import Link from "next/link";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-[2rem] border border-border/60 bg-card p-6 sm:p-8 lg:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">Pricing</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Simple plans for creators and teams.
          </h1>
          <p className="mt-4 text-base leading-8 text-muted-foreground">
            Start free, upgrade when you need more generations, private history, or faster access
            to premium style workflows.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-[1.5rem] border border-border/50 bg-background/40 p-6">
            <h2 className="text-xl font-semibold text-foreground">Free</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Great for trying the Studio and creating a few polished restyles.
            </p>
            <p className="mt-4 text-3xl font-semibold text-foreground">$0</p>
          </section>

          <section className="rounded-[1.5rem] border border-border/50 bg-background/40 p-6">
            <h2 className="text-xl font-semibold text-foreground">Pro</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Unlock higher limits, faster generation, and more creative flexibility.
            </p>
            <p className="mt-4 text-3xl font-semibold text-foreground">Coming soon</p>
          </section>
        </div>

        <Link href="/" className="text-sm font-medium text-primary transition-colors hover:text-primary/80">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
