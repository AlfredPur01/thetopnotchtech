import type { Metadata } from "next";
import { PackagesPreview } from "@/components/home/PackagesPreview";
import { InternationalProof } from "@/components/home/InternationalProof";
import { FAQAccordion, type FAQItem } from "@/components/ui/FAQAccordion";
import { CTABanner } from "@/components/ui/CTABanner";

export const metadata: Metadata = {
  title: "Pricing & Packages | Topnotch Tech Innovations",
  description:
    "Transparent USD packages for brand, website, MVP, growth and AI automation. Fixed scope, weekly demos, milestone payments. Serving US, UK, Canada, Australia, Netherlands and Africa.",
};

const FAQ: FAQItem[] = [
  { question: "Why is pricing in USD?", answer: "Most of our international clients budget in USD, GBP, EUR, AUD or CAD. We quote in USD and invoice in a currency we agree upfront. African engagements are scoped locally — talk to us." },
  { question: "How do payments work?", answer: "Milestone payments tied to deliverables, agreed in writing before work starts. We confirm the payment method (bank transfer or agreed provider) in your proposal — no surprises, no open-ended hourly billing." },
  { question: "Who owns the work?", answer: "You do. IP, source code, design files, ad accounts and data transfer to you on payment. We are happy to sign an NDA before discussing sensitive details." },
  { question: "What timezone overlap do we get?", answer: "We work from Nigeria (WAT, UTC+1): a full working day with the UK and Netherlands, US-East mornings, and structured async updates for Canada and Australia." },
  { question: "What is not included?", answer: "Ad spend, stock assets, third-party subscriptions and hosting fees are separate and always flagged before you commit. Every proposal states inclusions and exclusions plainly." },
  { question: "Can we start small?", answer: "Yes — that is the point of the sprints and the AI audit. Prove the fit on a fixed-scope engagement before committing to anything larger." },
];

export default function PricingPage() {
  return (
    <main>
      <section className="bg-white pt-32 pb-4 md:pt-40">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">Pricing &amp; packages</p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Senior brand, product &amp; growth — priced in the open
          </h1>
          <p className="mt-6 text-base text-brand-muted">
            No “contact us for pricing” games. Pick a starting point, book a free intro call,
            and get a fixed-scope proposal within 24 hours on business days.
          </p>
        </div>
      </section>
      <PackagesPreview />
      <InternationalProof />
      <FAQAccordion id="faq" heading="Pricing questions, answered" items={FAQ} />
      <CTABanner
        heading="Ready when you are"
        subtext="Tell us what you are building. We reply within 24 hours on business days with next steps and a fixed-scope proposal."
        primaryLabel="Book a free intro call"
        primaryHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
        variant="orange"
      />
    </main>
  );
}
