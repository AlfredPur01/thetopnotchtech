import type { Metadata } from "next";
import { COUNTRY_PAGES } from "@/data/landing-pages";
import { LandingFinalCta, LandingHero, LandingList } from "@/components/landing/LandingSections";

const page = COUNTRY_PAGES.find((p) => p.slug === "rw")!;

// Route architecture prepared; kept out of search indexing until genuinely
// localized content (market proof, local FAQs, currency detail) is verified.
export const metadata: Metadata = {
  title: `Technology Partner for ${page.name} Businesses | Topnotch Tech Innovations`,
  description: page.intro,
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <main className="bg-white">
      <LandingHero
        eyebrow={`Serving ${page.name}`}
        headline={`A Technology Partner for Ambitious ${page.name} Businesses.`}
        intro={page.intro}
        cta="Book a Strategy Call"
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LandingList
            heading="How working with us works"
            items={[
              "Based in Osogbo, Osun State, Nigeria; we do not claim a physical office in your country.",
              "Structured remote collaboration with agreed communication channels and progress demonstrations.",
              "Milestone-based payments and ownership of agreed project assets.",
              "Confidentiality arrangements available before sensitive information is exchanged.",
              "Published USD pricing with locally scoped African engagements where appropriate.",
            ]}
          />
        </div>
      </section>
      <LandingFinalCta cta="Book a Strategy Call" />
    </main>
  );
}
