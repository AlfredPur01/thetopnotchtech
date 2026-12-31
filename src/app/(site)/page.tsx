import { HeroSection } from "@/components/home/HeroSection";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyUs } from "@/components/home/WhyUs";
import { OurProcess } from "@/components/home/OurProcess";
import { Industries } from "@/components/home/Industries";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { InternationalProof } from "@/components/home/InternationalProof";
import { StatsBanner } from "@/components/home/StatsBanner";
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
      <ServicesOverview />
      <InternationalProof />
      <PackagesPreview />
      <WhyUs />
      <OurProcess />
      <Industries />
      <StatsBanner />
      <CaseStudiesPreview caseStudies={caseStudies} />
      <TestimonialsGrid id="testimonials" heading="What Our Clients Say" testimonials={testimonials} />
      <TeamPreview members={teamMembers} />
      <LatestInsights posts={blogPosts} />
      <FAQAccordion id="faq" heading="Frequently Asked Questions" items={HOME_FAQ_ITEMS} />
      <CTABanner
        heading="Your next client is checking you out right now"
        subtext="Make sure what they find convinces them. Book a free intro call — we reply within 24 hours on business days with a fixed-scope proposal."
        primaryLabel="Book a free intro call"
        primaryHref="/contact"
        secondaryLabel="See packages & pricing"
        secondaryHref="/pricing"
        variant="orange"
      />
    </main>
  );
}
