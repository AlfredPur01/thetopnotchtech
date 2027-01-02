import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRY_PAGES } from "@/data/landing-pages";

export const metadata: Metadata = {
  title: "Industries | Topnotch Tech Innovations",
  description:
    "Technology solutions for SaaS, fintech, healthcare, logistics, education, e-commerce, real estate, professional services, creators and enterprise.",
};

export default function IndustriesPage() {
  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Industries
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Built for Businesses Moving Forward.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">
            Industry context shapes good technology decisions. Explore how we approach the
            problems, objectives and constraints of your sector.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {INDUSTRY_PAGES.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="group rounded-2xl border border-gray-100 bg-brand-light p-6 transition-shadow hover:shadow-lg"
            >
              <h2 className="font-display text-lg font-semibold text-brand-blue group-hover:text-brand-orange">
                {industry.headline}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{industry.intro}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
