"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BarChart3, Cloud, Code2, Globe2, Lightbulb, Megaphone, PenTool, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface TopicCategory {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const TOPIC_CATEGORIES: TopicCategory[] = [
  {
    icon: Code2,
    title: "Software Engineering",
    description: "Architecture, development practice and engineering decisions that hold up in production.",
    href: "/blog#latest-articles",
  },
  {
    icon: PenTool,
    title: "Product Development",
    description: "Validation, roadmaps and building products customers actually need.",
    href: "/blog#latest-articles",
  },
  {
    icon: Lightbulb,
    title: "Artificial Intelligence",
    description: "Practical AI applications, automation and intelligent systems for business.",
    href: "/blog#latest-articles",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Protecting digital assets, data and customer trust.",
    href: "/blog#latest-articles",
  },
  {
    icon: Globe2,
    title: "Digital Transformation",
    description: "Modernizing operations, systems and business models.",
    href: "/blog#latest-articles",
  },
  {
    icon: PenTool,
    title: "Branding & Design",
    description: "Brand strategy and product design that earn attention and trust.",
    href: "/blog#latest-articles",
  },
  {
    icon: Megaphone,
    title: "Marketing & Growth",
    description: "Customer acquisition and growth systems that compound.",
    href: "/blog#latest-articles",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "Cloud infrastructure, DevOps and reliable platforms.",
    href: "/blog#latest-articles",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Turning data into decisions, dashboards and intelligence.",
    href: "/blog#latest-articles",
  },
  {
    icon: TrendingUp,
    title: "Business Strategy",
    description: "Technology investment and strategy for ambitious organizations.",
    href: "/blog#latest-articles",
  },
];

export function TopicCategories() {
  return (
    <section id="topic-categories" className="bg-brand-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl"
        >
          Explore Insights by Topic
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5"
        >
          {TOPIC_CATEGORIES.map(({ icon: Icon, title, description, href }) => (
            <motion.div key={title} variants={fadeUp} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-brand-blue">
                {title}
              </h3>
              <p className="mt-2 text-sm text-brand-muted">{description}</p>
              <Link
                href={href}
                className="mt-4 inline-block text-sm text-brand-orange underline-offset-4 hover:underline"
              >
                View Articles &rarr;
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
