import type { Metadata } from "next";
import { TalentPoolForm } from "@/components/careers/TalentPoolForm";

export const metadata: Metadata = {
  title: "Talent Network | Careers at Topnotch Tech Innovations",
  description:
    "Join the Topnotch Tech talent network. Exceptional talent does not always fit neatly into an existing job description.",
};

export default function TalentNetworkPage() {
  return (
    <main className="bg-white pt-24">
      <div className="mx-auto max-w-3xl px-4 pt-10 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
          Join our talent network
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-blue">
          Don&apos;t See the Right Opportunity Yet?
        </h1>
        <p className="mt-5 leading-relaxed text-brand-muted">
          Exceptional talent does not always fit neatly into an existing job description. Submit
          your professional profile, area of specialization and supporting work for consideration
          when relevant opportunities become available. Select &ldquo;Talent Network&rdquo; as the
          position in the form below.
        </p>
      </div>
      <TalentPoolForm />
    </main>
  );
}
