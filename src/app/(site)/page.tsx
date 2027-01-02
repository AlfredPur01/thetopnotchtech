import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ProblemAwareness } from "@/components/home/ProblemAwareness";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyUs } from "@/components/home/WhyUs";
import { OurProcess } from "@/components/home/OurProcess";
import { Industries } from "@/components/home/Industries";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { InternationalProof } from "@/components/home/InternationalProof";
import { CaseStudiesPreview } from "@/components/home/CaseStudiesPreview";
import { TeamPreview } from "@/components/home/TeamPreview";
import { LatestInsights } from "@/components/home/LatestInsights";
import { TestimonialsGrid } from "@/components/ui/TestimonialsGrid";
import { FAQAccordion, type FAQItem } from "@/components/ui/FAQAccordion";
import { CTABanner } from "@/components/ui/CTABanner";
import { getCaseStudies } from "@/lib/case-studies";
import { getBlogPosts } from "@/lib/blog";
import { getTestimonialsByPlacement } from "@/lib/testimonials";
import { getTeamMembers } from "@/lib/team";

const HOME_FAQ_ITEMS: FAQItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "In the open: Brand Sprints $2,500–$5,000, websites $3,500–$9,000, MVP sprints $7,500–$20,000, growth from $1,500/month. See /pricing — then a free intro call gets you a fixed-scope proposal.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Most websites take 3-6 weeks and software projects take 6-12 weeks depending on complexity. We'll give you a realistic timeline during our strategy call.",
  },
  {
    question: "Do you offer ongoing support and maintenance?",
    answer:
      "Yes. Every project includes a support window after launch, and we offer monthly maintenance plans for updates, monitoring, and improvements.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Absolutely. We audit your current site, identify what's holding back conversions and performance, and rebuild it with a modern, scalable foundation.",
  },
  {
    question: "Do you work with clients in the US, UK, Canada, Australia and the Netherlands?",
    answer:
      "Yes — that is who these packages are built for. We work from Nigeria (WAT): full UK/EU overlap, US-East mornings, async updates for Canada and Australia. NDA on request, milestone payments, and you own the IP and source code.",
  },
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [caseStudies, blogPosts, testimonials, teamMembers] = await Promise.all([
    getCaseStudies(),
    getBlogPosts(),
    getTestimonialsByPlacement("home"),
    getTeamMembers(),
  ]);

  return (
    <main>
      <HeroSection />
      <TrustedBy />
      <ProblemAwareness />
      <ServicesOverview />
      <WhyUs />
      <Industries />
      <CaseStudiesPreview caseStudies={caseStudies} />
      <TestimonialsGrid id="testimonials" heading="What Our Clients Say" testimonials={testimonials} />
      <OurProcess />
      <InternationalProof />
      <PackagesPreview />
      <TeamPreview members={teamMembers} />
      <LatestInsights posts={blogPosts} />
      <FAQAccordion id="faq" heading="Frequently Asked Questions" items={HOME_FAQ_ITEMS} />
      <CTABanner
        heading="Your Next Stage of Growth Deserves the Right Technology Partner."
        subtext="Whether you have a clearly defined project or a complex business challenge that requires strategic clarity, let’s explore what is possible. Tell us what you are building, what you are trying to solve and where you want your business to go. We’ll help you determine the most appropriate next step. No obligation. An honest conversation about your business, your objectives and the right way forward."
        primaryLabel="Book Your Strategy Call"
        primaryHref="/contact"
        secondaryLabel="Discuss Your Project"
        secondaryHref="/contact"
        variant="orange"
      />
    </main>
  );
}
