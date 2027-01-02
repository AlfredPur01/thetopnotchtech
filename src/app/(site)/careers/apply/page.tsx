import type { Metadata } from "next";
import { TalentPoolForm } from "@/components/careers/TalentPoolForm";

export const metadata: Metadata = {
  title: "Apply | Careers at Topnotch Tech Innovations",
  description:
    "Apply for a talent-pool opening at Topnotch Tech Innovations. Extraordinary work begins with exceptional people.",
};

export default function ApplyPage() {
  return (
    <main className="bg-white pt-24">
      <div className="mx-auto max-w-3xl px-4 pt-10 text-center">
        <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">Careers</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-blue">
          Extraordinary Work Begins With Exceptional People.
        </h1>
      </div>
      <TalentPoolForm />
    </main>
  );
}
