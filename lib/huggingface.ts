import { InferenceClient } from "@huggingface/inference";

const hfToken = process.env.HF_TOKEN;

if (!hfToken) {
  throw new Error("Missing HF_TOKEN environment variable");
}

export const hf = new InferenceClient(hfToken);