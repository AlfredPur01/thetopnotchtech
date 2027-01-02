import Link from "next/link";
import type { CountryPage } from "@/data/landing-pages";
import { LandingFinalCta, LandingHero, LandingList } from "@/components/landing/LandingSections";

export function CountryPageView({ page }: { page: CountryPage }) {
  return (
    <main className="bg-white">
      <LandingHero
        eyebrow={`Serving ${page.name}`}
        headline={`A Technology Partner for Ambitious ${page.name} Businesses.`}
        intro={page.intro}
        cta="Book a Strategy Call"
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-14 px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-blue">
              Working across time zones
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">{page.overlap}</p>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Based in Osogbo, Osun State, Nigeria
              {page.slug === "ng" ? ", serving Nigerian clients from home" : `; we do not claim a physical office in ${page.name}`}.
              Collaboration is structured: agreed channels, regular progress
              demonstrations, milestone-based payments, confidentiality arrangements on request,
              and ownership of agreed project assets.
            </p>
          </div>
          <LandingList heading={`Where ${page.name} clients typically start`} items={page.focus} />
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-blue">Investment</h2>
            <p className="mt-4 leading-relaxed text-brand-muted">{page.pricing}</p>
            <Link href="/pricing" className="mt-3 inline-block font-medium text-brand-orange hover:underline">
              See engagement models and pricing
            </Link>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-blue">
              Questions from {page.name} businesses
            </h2>
            <div className="mt-5 divide-y divide-gray-100">
              {page.faq.map(([q, a]) => (
                <section key={q} className="py-5">
                  <h3 className="font-display font-semibold text-brand-blue">{q}</h3>
                  <p className="mt-2 leading-relaxed text-brand-muted">{a}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
      <LandingFinalCta cta="Book a Strategy Call" />
    </main>
  );
}
