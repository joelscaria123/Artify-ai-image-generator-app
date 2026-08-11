"use client";

import Image from "next/image";
import { DownloadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  downloadImageFromUrl,
  formatHistoryDate,
} from "@/lib/utils";

import {
  GenerationHistorySummaryItem,
  type HFImageModel,
} from "@/lib/types";

const hfImageModelLabels: Record<HFImageModel, string> = {
  "runwayml/stable-diffusion-v1-5": "SD 1.5 (Stable)",
  "stabilityai/stable-diffusion-2-1": "SD 2.1 (Image-to-Image)",
  "lllyasviel/sd-controlnet-depth": "ControlNet Depth",
};

export function HistoryPreviewDialog({
  item,
  onClose,
}: {
  item: GenerationHistorySummaryItem;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="flex w-full max-w-6xl flex-col gap-6 rounded-2xl bg-background p-6 md:flex-row">
        
        {/* IMAGE PREVIEW */}
        <div className="relative h-[400px] w-full md:h-auto md:flex-1">
          <Image
            src={item.resultImageUrl}
            alt={`${item.styleLabel} large preview`}
            fill
            unoptimized
            className="object-contain rounded-xl"
          />
        </div>

        {/* DETAILS */}
        <div className="flex flex-col gap-5 md:w-[400px]">
          <div>
            <p className="text-sm uppercase text-primary">
              History Preview
            </p>

            <h3 className="mt-2 text-2xl font-semibold text-foreground">
              {item.styleLabel}
            </h3>

            <p className="text-sm text-muted-foreground">
              Saved generation details for this result.
            </p>
          </div>

          <div className="grid gap-3 rounded-xl border p-4">
            <HistoryMetaRow
              label="Model"
              value={
                hfImageModelLabels[item.model as HFImageModel] ??
                item.model
              }
            />
            <HistoryMetaRow
              label="Generated"
              value={formatHistoryDate(item.createdAt)}
            />
            <HistoryMetaRow
              label="Style"
              value={item.styleLabel}
            />
            <HistoryMetaRow
              label="Source File"
              value={
                item.originalFileName ?? "Uploaded image"
              }
            />
          </div>

          <div className="mt-auto flex gap-3">
            <Button
              className="flex-1 gap-2"
              onClick={() => {
                void downloadImageFromUrl(
                  item.resultImageUrl,
                  `${item.styleSlug}-result.png`
                );
              }}
            >
              <DownloadIcon className="size-4" />
              Download
            </Button>

            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryMetaRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}