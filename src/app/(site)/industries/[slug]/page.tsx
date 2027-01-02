import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { INDUSTRY_PAGES } from "@/data/landing-pages";
import { LandingFinalCta, LandingHero, LandingList } from "@/components/landing/LandingSections";

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = INDUSTRY_PAGES.find((i) => i.slug === params.slug);
  if (!industry) return { title: "Industries | Topnotch Tech Innovations" };
  return {
    title: `${industry.headline} | Topnotch Tech Innovations`,
    description: industry.intro,
  };
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const industry = INDUSTRY_PAGES.find((i) => i.slug === params.slug);
  if (!industry) notFound();
  return (
    <main className="bg-white">
      <LandingHero
        eyebrow="Industry solutions"
        headline={industry.headline}
        intro={industry.intro}
        cta="Discuss Your Project"
      />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LandingList heading="What we build and improve" items={industry.capabilities} />
          <p className="mt-10 leading-relaxed text-brand-muted">
            Every engagement starts with your business objectives, security and data-protection
            considerations, and the systems you already run. We do not claim industry
            certifications we do not hold; where regulated requirements apply, we design with
            your compliance obligations in view and say plainly what needs specialist review.
          </p>
        </div>
      </section>
      <LandingFinalCta cta="Book a Strategy Call" />
    </main>
  );
}
