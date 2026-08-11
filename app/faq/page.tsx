import Link from "next/link";

const faqs = [
  {
    question: "How does style transfer work?",
    answer:
      "Upload an image, choose a style preset, and generate a new version that keeps the same subject while applying the selected artistic treatment.",
  },
  {
    question: "Can I use my own images?",
    answer:
      "Yes. You can upload JPG, PNG, or WEBP images and use them as the source for your styled result.",
  },
  {
    question: "Is my data private?",
    answer:
      "The Studio is built to keep your workflow private by default, and your generated images are stored for your account history.",
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-[2rem] border border-border/60 bg-card p-6 sm:p-8 lg:p-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary">FAQ</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions.
          </h1>
        </div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <section key={item.question} className="rounded-[1.5rem] border border-border/50 bg-background/40 p-5">
              <h2 className="text-lg font-semibold text-foreground">{item.question}</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.answer}</p>
            </section>
          ))}
        </div>

        <Link href="/" className="text-sm font-medium text-primary transition-colors hover:text-primary/80">
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
