import { countGenerationsSince, createGeneration, utcMonthStart } from "@/db/generations";
import { getMonthlyGenerationLimit } from "@/lib/generation-quota";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import sharp from "sharp";
import * as Sentry from "@sentry/nextjs";
import { ACCEPTED_SOURCE_IMAGE_MIME_TYPES } from "@/lib/constants";
import { getStylePreset } from "@/lib/style-presets";
import { uploadBufferToImageKit } from "@/lib/imagekit";

export const runtime = "nodejs";

type EditImageSize = "1024x1024" | "1536x1024" | "1024x1536";

type GenerateImageRequest = {
  sourceImageUrl?: string;
  sourceMimeType?: string;
  originalFileName?: string;
  styleSlug?: string;
  model?: string;
};

async function generateImageWithFallback({
  model,
  prompt,
  width,
  height,
}: {
  model: string;
  prompt: string;
  width: number;
  height: number;
}) {
  const stylePrompt = `${prompt}\n\nStyle: ${model}`;
  const url = new URL("https://image.pollinations.ai/prompt/" + encodeURIComponent(stylePrompt));
  url.searchParams.set("width", String(width));
  url.searchParams.set("height", String(height));
  url.searchParams.set("model", "flux");
  url.searchParams.set("nologo", "true");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Free image provider request failed: ${response.status} ${response.statusText}`);
  }

  return {
    response: await response.blob(),
    modelUsed: model,
  };
}

async function inferImageSize(imageBuffer: Buffer): Promise<EditImageSize> {
  try {
    const metadata = await sharp(imageBuffer).metadata();

    if (!metadata.width || !metadata.height) {
      return "1024x1024";
    }

    const aspectRatio = metadata.width / metadata.height;

    if (aspectRatio > 1.08) return "1536x1024";
    if (aspectRatio < 0.92) return "1024x1536";

    return "1024x1024";
  } catch {
    return "1024x1024";
  }
}

export async function POST(request: Request) {
  const { userId, has } = await auth();

  if (!userId) {
    console.error("❌ Unauthorized request");
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const monthlyLimit = getMonthlyGenerationLimit(has);
  const usedThisMonth = await countGenerationsSince(userId, utcMonthStart());

  if (usedThisMonth >= monthlyLimit) {
    console.warn("❌ Quota exceeded", { usedThisMonth, monthlyLimit });

    Sentry.logger.warn("generation.quota_exceeded", {
      limit: monthlyLimit,
      used: usedThisMonth,
    });

    return NextResponse.json(
      {
        error: `Monthly generation limit reached (${monthlyLimit} images).`,
        code: "QUOTA_EXCEEDED",
        limit: monthlyLimit,
        used: usedThisMonth,
      },
      { status: 429 }
    );
  }

  const body = (await request.json()) as GenerateImageRequest;

  // 🔍 DEBUG LOG
  console.log("📦 REQUEST BODY:", body);

  const {
    model,
    originalFileName,
    sourceImageUrl,
    sourceMimeType,
    styleSlug,
  } = body;

  if (!model) {
    console.error("❌ Missing model");
    return NextResponse.json(
      { error: "Please choose a model" },
      { status: 400 }
    );
  }

  if (!sourceImageUrl) {
    console.error("❌ Missing sourceImageUrl");
    return NextResponse.json(
      { error: "Please upload an image first" },
      { status: 400 }
    );
  }

  if (
    typeof sourceMimeType !== "string" ||
    !ACCEPTED_SOURCE_IMAGE_MIME_TYPES.has(sourceMimeType)
  ) {
    console.error("❌ Invalid MIME type:", sourceMimeType);
    return NextResponse.json(
      { error: "Only JPG, PNG, and WEBP files are supported" },
      { status: 400 }
    );
  }

  if (typeof styleSlug !== "string") {
    console.error("❌ Missing stylesSlug");
    return NextResponse.json(
      { error: "Please choose a style" },
      { status: 400 }
    );
  }

  const preset = getStylePreset(styleSlug);

  if (!preset) {
    console.error("❌ Invalid stylesSlug:", styleSlug);
    return NextResponse.json(
      { error: "Unknown style preset" },
      { status: 400 }
    );
  }

  const imageResponse = await fetch(sourceImageUrl);

  if (!imageResponse.ok) {
    console.error("❌ Failed to fetch source image:", sourceImageUrl);
    return NextResponse.json(
      { error: "Could not fetch the uploaded source image." },
      { status: 404 }
    );
  }

  const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
  const imageSize = await inferImageSize(imageBuffer);

  const prompt = [
    preset.prompt,
    "Treat the uploaded image as the source composition and subject reference.",
    "Preserve the person's identity, pose, facial features, clothing, framing, and main scene layout.",
    "Apply only the requested artistic style transformation while keeping the same subject and composition.",
    "Do not add extra people, extra limbs, duplicate subjects, or change the overall camera angle.",
  ].join("\n\n");

  try {
    const sizeMap: Record<EditImageSize, { width: number; height: number }> = {
      "1024x1024": { width: 1024, height: 1024 },
      "1536x1024": { width: 1536, height: 1024 },
      "1024x1536": { width: 1024, height: 1536 },
    };

    const { width, height } = sizeMap[imageSize];

    console.log("🚀 Sending to HF:", {
      model,
      width,
      height,
      mime: sourceMimeType,
      style: styleSlug,
    });

    const { response, modelUsed } = await generateImageWithFallback({
      model,
      prompt,
      width,
      height,
    });

    const arrayBuffer = await response.arrayBuffer();
    const resultBuffer = Buffer.from(arrayBuffer);

    const imageBase64 = resultBuffer.toString("base64");

    const { url: resultImageUrl } = await uploadBufferToImageKit({
      buffer: resultBuffer,
      fileName: `${preset.slug}-result.png`,
      folder: `/users/${userId}/results`,
      mimeType: "image/png",
    });

    const savedGeneration = await createGeneration({
      clerkUserId: userId,
      originalFileName:
        typeof originalFileName === "string" ? originalFileName : null,
      sourceImageUrl,
      resultImageUrl,
      styleSlug: preset.slug,
      styleLabel: preset.label,
      model: modelUsed,
      promptUsed: prompt,
    });

    return NextResponse.json({
      imageBase64,
      mimeType: "image/png",
      promptUsed: prompt,
      style: { slug: preset.slug, label: preset.label },
      model: modelUsed,
      savedGeneration,
    });
  } catch (error) {
    console.error("❌ generate-image route failed", error);

    const message =
      error instanceof Error
        ? error.message
        : "Image generation failed";

    const userMessage =
      message.includes("ENOTFOUND") ||
      message.includes("fetch failed") ||
      message.includes("api-inference") ||
      message.includes("getaddrinfo")
        ? "Image generation is currently unavailable because the Hugging Face inference service could not be reached from this environment."
        : message || "Image generation failed";

    return NextResponse.json(
      { error: userMessage },
      { status: 500 }
    );
  }
}