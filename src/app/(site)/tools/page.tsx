import type { Metadata } from "next";
import Link from "next/link";
import { ToolsSuite } from "@/components/tools/ToolsSuite";

export const metadata: Metadata = {
  title: "Free Business & Technology Tools | Topnotch Tech Innovations",
  description:
    "Practical calculators and assessments to help founders and businesses assess digital needs and make more informed decisions. Estimates, not guaranteed outcomes.",
};

export default function ToolsPage() {
  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Free Tools for Better Business Decisions
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Clarity Before Commitment.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">
            Before investing in technology, it helps to understand the opportunity, evaluate the
            requirements and establish realistic expectations. Explore practical tools designed
            to help founders and businesses assess their digital needs and make more informed
            decisions. Every result is an estimate based on your inputs, not a guaranteed
            outcome.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ToolsSuite />
        </div>
      </section>

      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Need a More Detailed Assessment?
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            Our free tools provide an initial perspective. Your business may require a more
            comprehensive evaluation based on its specific requirements.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-blue"
          >
            Request a Professional Assessment
          </Link>
        </div>
      </section>
    </main>
  );
}
