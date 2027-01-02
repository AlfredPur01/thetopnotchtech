import type { Metadata } from "next";
import { ACQUISITION_PAGES } from "@/data/landing-pages";
import { LandingFinalCta, LandingHero, LandingList } from "@/components/landing/LandingSections";

const page = ACQUISITION_PAGES.find((p) => p.slug === "modernize-your-existing-software")!;

export const metadata: Metadata = {
  title: `${page.headline} | Topnotch Tech Innovations`,
  description: page.intro,
};

export default function Page() {
  return (
    <main className="bg-white">
      <LandingHero eyebrow="Technology partnership" headline={page.headline} intro={page.intro} cta={page.cta} />
      <section className="py-16">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <LandingList heading="Signs it is time to act" items={page.problems} />
          <LandingList heading="How we approach it" items={page.approach} />
        </div>
        <p className="mx-auto mt-12 max-w-3xl px-4 text-center text-sm leading-relaxed text-brand-muted">
          We compete on capability, transparency and outcomes. Comparisons on this page describe
          delivery models in general terms; we do not misrepresent any named competitor.
        </p>
      </section>
      <LandingFinalCta cta={page.cta} />
    </main>
  );
}
