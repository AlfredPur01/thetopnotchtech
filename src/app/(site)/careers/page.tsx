import type { Metadata } from "next";
import { CareersHero } from "@/components/careers/CareersHero";
import { WhyWorkWithUs } from "@/components/careers/WhyWorkWithUs";
import { OpenRoles } from "@/components/careers/OpenRoles";
import { CultureSection } from "@/components/careers/CultureSection";
import { TalentPoolForm } from "@/components/careers/TalentPoolForm";
import { CareersClosing } from "@/components/careers/CareersClosing";

export const metadata: Metadata = {
  title: "Technology Careers & Open Roles | Topnotch Tech Innovations",
  description:
    "Explore career opportunities in software engineering, cybersecurity, artificial intelligence, machine learning, product design, product management, data analytics and more at Topnotch Tech Innovations.",
};

export default function CareersPage() {
  return (
    <main>
      <CareersHero />
      <CultureSection />
      <WhyWorkWithUs />
      <OpenRoles />
      <TalentPoolForm />
      <CareersClosing />
    </main>
  );
}
