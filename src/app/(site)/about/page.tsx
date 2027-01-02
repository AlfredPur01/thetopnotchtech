import { AboutHero } from "@/components/about/AboutHero";
import { CoreValues } from "@/components/about/CoreValues";
import { TeamGrid } from "@/components/about/TeamGrid";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { CTABanner } from "@/components/ui/CTABanner";
import { getTeamMembers } from "@/lib/team";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const members = await getTeamMembers();

  return (
    <main>
      <AboutHero />
      <CoreValues />
      <TeamGrid members={members} />
      <WhyChooseUs />
      <CTABanner
        heading="Your Next Stage of Growth Deserves the Right Technology Partner."
        subtext="Tell us what you are building, what you are trying to solve and where you want your business to go."
        primaryLabel="Book Your Strategy Call"
        primaryHref="/contact"
        variant="blue"
      />
    </main>
  );
}
