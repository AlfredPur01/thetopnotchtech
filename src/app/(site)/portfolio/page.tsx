import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CTABanner } from "@/components/ui/CTABanner";
import { getPortfolioProjects } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const projects = await getPortfolioProjects();

  return (
    <main>
      <PortfolioHero />
      <PortfolioGrid projects={projects} />
      <CTABanner
        heading="Your Next Stage of Growth Deserves the Right Technology Partner."
        subtext="Tell us what you are building, what you are trying to solve and where you want your business to go."
        primaryLabel="Book Your Strategy Call"
        primaryHref="/contact"
        variant="navy"
      />
    </main>
  );
}
