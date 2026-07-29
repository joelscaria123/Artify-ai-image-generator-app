import { InferenceClient } from "@huggingface/inference";
import fs from "fs";

const hf = new InferenceClient(process.env.HF_TOKEN!);

async function generateImage() {
  try {
    const result = await hf.textToImage({
      model: "stabilityai/stable-diffusion-2",
      inputs: "a futuristic city at sunset, ultra realistic",
    });

    // ✅ Check if it's a string (URL/base64)
    if (typeof result === "string") {
      const res = await fetch(result);
      const arrayBuffer = await res.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync("output.png", buffer);
    }

    // ✅ Otherwise treat it as binary (Blob-like)
    else {
      const arrayBuffer = await (result as any).arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync("output.png", buffer);
    }

    console.log("✅ Image saved");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

generateImage();