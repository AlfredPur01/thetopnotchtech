import { CaseStudiesHero } from "@/components/case-studies/CaseStudiesHero";
import { CaseStudiesList } from "@/components/case-studies/CaseStudiesList";
import { CTABanner } from "@/components/ui/CTABanner";
import { getCaseStudies } from "@/lib/case-studies";

export const dynamic = "force-dynamic";

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();

  return (
    <main>
      <CaseStudiesHero />
      <CaseStudiesList caseStudies={caseStudies} />
      <CTABanner
        heading="Your Next Stage of Growth Deserves the Right Technology Partner."
        subtext="Whether you have a clearly defined project or a complex business challenge that requires strategic clarity, let’s explore what is possible."
        primaryLabel="Book Your Strategy Call"
        primaryHref="/contact"
        secondaryLabel="Discuss Your Project"
        secondaryHref="/contact#contact-form"
        variant="blue"
      />
    </main>
  );
}
