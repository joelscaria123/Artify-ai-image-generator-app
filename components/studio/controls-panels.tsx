"use client";

import Link from "next/link";
import {
  ChevronDownIcon,
  RefreshCcwIcon,
  SparklesIcon,
} from "lucide-react";

import { hfImageModels, type HFImageModel } from "@/lib/types";
import { stylePresets } from "@/lib/style-presets";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useStudioWorkbench } from "@/context/StudioWorkbenchContext";
import { GenerateButton, StylePresetCard } from "./workbench-ui";

const hfImageModelLabels: Record<HFImageModel, string> = {
  "runwayml/stable-diffusion-v1-5": "SD 1.5 (Stable)",
  "stabilityai/stable-diffusion-2-1": "SD 2.1 (Image-to-Image)",
  "lllyasviel/sd-controlnet-depth": "ControlNet Depth",
};

export function StudioControlsPanel() {
  const {
    error,
    file,
    inputId,
    isGenerateDisabled,
    isLoading,
    quota,
    replaceFile,
    selectedModel,
    selectedStyle,
    selectModel,
    selectStyle,
  } = useStudioWorkbench();

  return (
    <section>
      <h2 className="text-2xl font-semibold">Create a styled result</h2>
      <p className="text-muted-foreground">
        Upload an image, choose a style, and generate a new result.
      </p>

      {/* QUOTA */}
      <div className="mt-5 flex flex-col gap-2 rounded-[1.35rem] border border-border/45 bg-background/25 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-foreground">
          <span className="tabular-nums text-lg font-semibold text-primary">
            {quota.remaining}
          </span>{" "}
          generations left
          <span className="font-normal text-muted-foreground">
            {" "}
            ({quota.used} of {quota.limit} used this month)
          </span>
        </p>

        {quota.remaining <= 0 && (
          <Button className="text-sm font-medium" asChild>
            <Link href="/#pricing">View plans</Link>
          </Button>
        )}
      </div>

      {/* UPLOAD */}
      <div className="studio-panel-inset mt-7 rounded-[1.8rem] border p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[1.05rem] font-semibold text-foreground sm:text-[1.2rem]">
            1. Upload image
          </p>

          {file && (
            <Button
              variant="outline"
              size="sm"
              className="studio-pill gap-2 rounded-full px-3.5 py-1.5 text-xs"
              asChild
            >
              <label htmlFor={inputId} className="cursor-pointer">
                <RefreshCcwIcon className="size-4" />
                Change
              </label>
            </Button>
          )}
        </div>

        <input
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onClick={(e) => {
            e.currentTarget.value = "";
          }}
          onChange={(e) =>
            replaceFile(e.target.files?.[0] ?? null)
          }
        />

        <div className="mt-5 flex flex-col gap-4 rounded-[1.45rem] border border-border/35 bg-background/22 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <Button
              className="studio-primary-action rounded-full p-5 text-base font-semibold"
              asChild
            >
              <label htmlFor={inputId} className="cursor-pointer">
                {file ? "Replace Image" : "Upload Image"}
              </label>
            </Button>

            <p className="max-w-xl text-lg text-muted-foreground">
              {file
                ? file.name
                : "Choose a JPG, PNG, or WEBP file to begin."}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Supports JPG, PNG, and WEBP via upload.
        </p>
      </div>

      {/* STYLE */}
      <div className="mt-7">
        <p className="text-[1.05rem] font-semibold text-foreground sm:text-[1.2rem]">
          2. Choose a style
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stylePresets.map((preset) => (
            <StylePresetCard
              key={preset.slug}
              isSelected={preset.slug === selectedStyle}
              label={preset.label}
              onSelect={() => selectStyle(preset.slug)}
              thumbnailAlt={preset.thumbnailAlt}
              thumbnailPath={preset.thumbnailPath}
            />
          ))}
        </div>
      </div>

      {/* MODEL */}
      <div className="studio-panel-inset mt-7 rounded-[1.8rem] border p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[1.05rem] font-semibold text-foreground">
            3. Image model
          </p>
          <SparklesIcon className="size-4 text-primary" />
        </div>

        <div className="mt-4 relative">
          <select
            value={selectedModel}
            onChange={(event) =>
              selectModel(event.target.value as HFImageModel)
            }
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-auto w-full appearance-none rounded-[1.2rem] border-border/35 bg-background/25 px-4 py-3 pr-11 font-medium focus:border-primary"
            )}
          >
            {hfImageModels.map((model) => (
              <option key={model} value={model}>
                {hfImageModelLabels[model]}
              </option>
            ))}
          </select>

          <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Base is faster. Refiner improves quality.
        </p>
      </div>

      <GenerateButton
        disabled={isGenerateDisabled}
        isLoading={isLoading}
      />

      {error && (
        <div className="mt-5 rounded-[1.3rem] border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}
    </section>
  );
}