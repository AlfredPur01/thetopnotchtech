"use client";

import { motion } from "framer-motion";
import { Building2, Code2, GraduationCap, Megaphone, Rocket, ShoppingCart, type LucideIcon } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface Industry {
  icon: LucideIcon;
  label: string;
  description: string;
}

const INDUSTRIES: Industry[] = [
  { icon: Rocket, label: "Startup Founders", description: "Validate your ideas, launch your MVP and establish the technology foundation for your next stage of growth." },
  { icon: Building2, label: "Established Businesses", description: "Modernize outdated systems, improve operational efficiency and unlock new digital opportunities." },
  { icon: ShoppingCart, label: "Growing Brands", description: "Strengthen your positioning, improve customer acquisition and build a more compelling digital presence." },
  { icon: Code2, label: "Technology Companies", description: "Extend your engineering capabilities with experienced specialists who integrate into your product roadmap." },
  { icon: Megaphone, label: "Creators & Personal Brands", description: "Build owned digital platforms, develop new monetization channels and reduce dependence on third-party ecosystems." },
  { icon: GraduationCap, label: "Organizations & Institutions", description: "Develop dependable digital systems that improve service delivery, accessibility and operational effectiveness." },
];

export function Industries() {
  return (
    <section id="industries" className="bg-brand-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl"
        >
          Built for Businesses Moving Forward.
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {INDUSTRIES.map(({ icon: Icon, label, description }) => (
            <motion.div key={label} variants={fadeUp} className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand-blue shadow-sm">
                <Icon size={24} />
              </span>
              <p className="mt-3 text-sm font-medium text-brand-blue">{label}</p><p className="mt-2 text-sm text-brand-muted">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
