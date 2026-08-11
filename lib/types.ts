import type { GenerationQuotaSnapshot } from "@/lib/generation-quota";

export type HFImageModel =
  | "runwayml/stable-diffusion-v1-5"
  | "stabilityai/stable-diffusion-2-1"
  | "lllyasviel/sd-controlnet-depth";

export const hfImageModels: HFImageModel[] = [
  "lllyasviel/sd-controlnet-depth",
  "runwayml/stable-diffusion-v1-5",
];

export type StyleRef = {
  slug: string;
  label: string;
};

export type GenerationHistorySummaryItem = {
  id: string;
  clerkUserId: string;
  originalFileName: string | null;
  sourceImageUrl: string;
  resultImageUrl: string;
  styleSlug: string;
  styleLabel: string;
  model: HFImageModel;
  promptUsed: string;
  createdAt: string;
};

export type GenerationResult = {
  imageBase64: string;
  mimeType: "image/png" | "image/jpeg" | "image/webp";
  model: HFImageModel;
  savedGeneration: GenerationHistorySummaryItem;
  style: StyleRef;
  promptUsed: string;
};

export type StudioWorkbenchProps = {
  clerkUserId: string;
  initialHistory: GenerationHistorySummaryItem[];
  initialQuota: GenerationQuotaSnapshot;
};

export type UploadedSource = {
  imageUrl: string;
  originalFileName: string;
  sourceMimeType: string;
};