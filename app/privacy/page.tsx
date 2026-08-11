import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-[2rem] border border-border/60 bg-card p-6 sm:p-8 lg:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">Privacy</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Your images and results stay under your control.
          </h1>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            We build this studio around a calm, private workflow so you can create with confidence.
          </p>
        </div>

        <div className="space-y-4">
          <section className="rounded-[1.5rem] border border-border/50 bg-background/40 p-5">
            <h2 className="text-lg font-semibold text-foreground">What we use</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Uploaded source images and generated results are used to power your Studio session,
              display previews in your history, and support the generation experience you requested.
            </p>
          </section>

          <section className="rounded-[1.5rem] border border-border/50 bg-background/40 p-5">
            <h2 className="text-lg font-semibold text-foreground">What we do not do</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              We do not sell your content or share your uploaded images with third parties for unrelated
              marketing purposes. Your account history remains associated with your workspace.
            </p>
          </section>
        </div>

        <Link href="/" className="text-sm font-medium text-primary transition-colors hover:text-primary/80">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
