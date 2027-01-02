import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function LandingHero({
  eyebrow,
  headline,
  intro,
  cta,
}: {
  eyebrow: string;
  headline: string;
  intro: string;
  cta: string;
}) {
  return (
    <section className="bg-brand-light pb-16 pt-32 md:pt-40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
          {headline}
        </h1>
        <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">{intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            {cta} <ArrowRight size={16} />
          </Link>
          <Link
            href="/case-studies"
            className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-white"
          >
            Explore Our Work
          </Link>
        </div>
        <p className="mt-6 text-sm text-brand-muted">
          Senior-led execution · Transparent project scope · Milestone-based delivery · Regular
          progress demonstrations · Ownership of agreed project assets
        </p>
      </div>
    </section>
  );
}

export function LandingList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-semibold text-brand-blue">{heading}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-brand-muted">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LandingFinalCta({ cta }: { cta: string }) {
  return (
    <section className="bg-brand-navy py-20 text-center text-white">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">
          Your Next Stage of Growth Deserves the Right Technology Partner.
        </h2>
        <p className="mt-5 leading-relaxed text-gray-300">
          Whether you have a clearly defined project or a complex business challenge that
          requires strategic clarity, let&apos;s explore what is possible.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-blue"
        >
          {cta}
        </Link>
      </div>
    </section>
  );
}
