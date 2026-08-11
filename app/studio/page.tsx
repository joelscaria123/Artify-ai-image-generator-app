import StudioWorkbench from "@/components/studio/workbench";
import { Button } from "@/components/ui/button";
import { listUserGenerationSummaries } from "@/db/generations";
import {
  getGenerationQuotaSnapshot,
  MONTHLY_GENERATION_LIMITS,
} from "@/lib/generation-quota";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import type {
  GenerationHistorySummaryItem,
  HFImageModel,
} from "@/lib/types";

async function StudioPage() {
  const { userId, has } = await auth();

  const initialHistory: GenerationHistorySummaryItem[] = userId
    ? (await listUserGenerationSummaries(userId)).map((item) => ({
        ...item,
        // ✅ fix type mismatch
        model: item.model as HFImageModel,

        // ✅ convert Date → string
        createdAt: item.createdAt.toISOString(),
      }))
    : [];

  const initialQuota =
    userId != null
      ? await getGenerationQuotaSnapshot(has, userId)
      : {
          limit: MONTHLY_GENERATION_LIMITS.free,
          used: 0,
          remaining: MONTHLY_GENERATION_LIMITS.free,
        };

  return (
    <main className="min-h-screen bg-background p-3 sm:p-4 lg:p-5">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex items-center justify-between sm:mb-8">
          <Link href="/">
            <p className="text-3xl font-mono text-primary uppercase font-semibold tracking-wide sm:text-[2.15rem]">
              Artify
            </p>
          </Link>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <Button
              variant="outline"
              type="button"
              tabIndex={-1}
              className="studio-pill-strong pointer-events-none rounded-full px-4 py-2 text-sm"
            >
              Studio
            </Button>

            <div className="studio-pill-strong flex items-center justify-center rounded-full border p-1">
              <UserButton />
            </div>
          </div>
        </header>

        <StudioWorkbench
          clerkUserId={userId ?? ""}
          initialHistory={initialHistory}
          initialQuota={initialQuota}
        />
      </div>
    </main>
  );
}

export default StudioPage;