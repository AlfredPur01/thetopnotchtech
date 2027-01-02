"use client";

import { motion } from "framer-motion";
import { BarChart3, Clock, Lightbulb, Target, type LucideIcon } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface WhyUsItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const WHY_US_ITEMS: WhyUsItem[] = [
  { icon: Target, title: "Business-first thinking", description: "Every engagement begins with understanding the commercial challenge, not simply recommending a technology." },
  { icon: Lightbulb, title: "Integrated expertise", description: "Strategists, engineers, designers and growth professionals collaborating toward one outcome." },
  { icon: Clock, title: "Predictable execution", description: "Defined project scope, milestone-based delivery and regular demonstrations that keep you informed." },
  { icon: BarChart3, title: "Ownership without dependency", description: "Your source code, design assets and agreed project deliverables belong to you, subject to the engagement terms." },
  { icon: Target, title: "Built for what comes next", description: "Solutions designed with maintainability, scalability and long-term business requirements in mind." },
];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-brand-navy py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center font-display text-3xl font-semibold sm:text-4xl"
        >
          One Strategic Partner. No Fragmented Execution.
        </motion.h2>

        <div className="mx-auto mt-6 max-w-3xl space-y-3 text-center text-sm text-gray-300"><p>Many businesses manage separate agencies for branding, software development and marketing.</p><p>The result is disconnected strategies, inconsistent customer experiences, communication gaps and unnecessary delays.</p><p>We take a different approach.</p><p>Topnotch Tech integrates these disciplines into one coordinated execution system, ensuring that your brand, technology and growth strategy work toward the same business objectives.</p></div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5"
        >
          {WHY_US_ITEMS.map(({ icon: Icon, title, description }) => (
            <motion.div key={title} variants={fadeUp} className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-brand-orange">
                <Icon size={24} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-gray-300">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
