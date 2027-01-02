"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Megaphone, Code2, Palette, Bot, Globe, Smartphone, ShieldCheck, type LucideIcon } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface ServiceCard {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  cta: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  { icon: Code2, title: "Software & Product Engineering", description: "Turn complex ideas into secure, scalable and commercially viable digital products. From customer-facing applications to enterprise systems, we engineer technology around your business objectives.", href: "/services#software-development", cta: "Explore Software Engineering" },
  { icon: Globe, title: "Website Development & Conversion Optimization", description: "Transform your website from a passive digital presence into an active business development asset designed to generate trust, qualified enquiries and revenue opportunities.", href: "/services#website-design-development", cta: "Explore Web Solutions" },
  { icon: Smartphone, title: "Mobile Application Development", description: "Create intuitive, high-performance mobile experiences that strengthen customer relationships, unlock new revenue channels and support your growth ambitions.", href: "/services#mobile-application-development", cta: "Explore Mobile Solutions" },
  { icon: Palette, title: "Brand Strategy & Identity", description: "Develop a distinctive market position and brand experience that communicates your value, establishes credibility and makes your business easier to recognize and choose.", href: "/services#branding-identity", cta: "Explore Brand Strategy" },
  { icon: Megaphone, title: "Digital Marketing & Growth", description: "Build a measurable customer acquisition system that connects audience research, content, advertising, landing pages and performance analytics.", href: "/services#digital-marketing", cta: "Explore Growth Solutions" },
  { icon: Bot, title: "AI & Business Process Automation", description: "Reduce repetitive workloads, eliminate operational bottlenecks and unlock greater productivity through intelligently designed AI-powered systems.", href: "/services#ai-automation", cta: "Explore AI Solutions" },
  { icon: ShieldCheck, title: "Cybersecurity & Digital Resilience", description: "Protect your digital assets and strengthen your technology infrastructure through security-conscious engineering, risk assessment and proactive protection.", href: "/services#cybersecurity-digital-resilience", cta: "Explore Cybersecurity" },
];

export function ServicesOverview() {
  return (
    <section id="services-overview" className="bg-brand-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Our solutions
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
            Everything You Need to Build, Transform and Scale Your Business.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {SERVICE_CARDS.map(({ icon: Icon, title, description, href, cta }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="rounded-2xl bg-white p-8 shadow-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Icon size={24} />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-brand-blue">
                {title}
              </h3>
              <p className="mt-3 text-sm text-brand-muted">{description}</p>
              <Link
                href={href}
                className="mt-6 inline-block text-brand-blue underline-offset-4 hover:underline"
              >
                {cta} &rarr;
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
