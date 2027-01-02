"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface RoleCategory {
  category: string;
  roles: string[];
}

/**
 * Current recruitment categories for the talent bench. These are
 * talent-pool openings, not immediate vacancies: specialists apply,
 * interview with Topnotch, and are assigned as matching client
 * projects come in.
 */
const ROLE_CATEGORIES: RoleCategory[] = [
  {
    category: "Frontend Engineering",
    roles: [
      "Senior React / Next.js Engineer",
      "Senior Angular Engineer",
      "Senior Vue.js / Nuxt.js Engineer",
      "Senior Svelte / SvelteKit Engineer",
      "Senior Frontend Engineer — TypeScript",
    ],
  },
  {
    category: "Backend & Platform Engineering",
    roles: [
      "Senior Python Backend Engineer",
      "Senior Node.js Backend Engineer",
      "Senior PHP / Laravel Engineer",
      "Senior Java / Spring Boot Engineer",
      "Senior .NET Backend Engineer",
      "Senior Go Backend Engineer",
      "Senior Rust Backend Engineer",
    ],
  },
  {
    category: "Mobile Engineering",
    roles: [
      "Senior React Native Engineer",
      "Senior Flutter Engineer",
      "Senior iOS / Android Engineer",
    ],
  },
  {
    category: "Product & Design",
    roles: ["Senior Product Designer", "Mid-Level Product Manager"],
  },
  {
    category: "Artificial Intelligence",
    roles: ["AI Engineer", "Machine Learning Engineer", "AI / MLOps Engineer"],
  },
  {
    category: "Cybersecurity",
    roles: [
      "Senior Application Security Engineer",
      "Senior Cloud Security Engineer",
      "Senior Security Operations Analyst",
      "Senior Penetration Tester",
      "Senior Digital Forensics & Incident Response Specialist",
      "Senior GRC Specialist",
    ],
  },
  {
    category: "Data & Analytics",
    roles: [
      "Senior Data Analyst",
      "Senior Data Engineer",
      "Senior Data Scientist",
    ],
  },
  {
    category: "Infrastructure & Quality",
    roles: [
      "Senior DevOps / Cloud Engineer",
      "Senior Site Reliability Engineer",
      "Senior QA Automation Engineer",
    ],
  },
];

const DEPARTMENTS = [
  "Software Engineering",
  "Mobile Engineering",
  "Artificial Intelligence & Machine Learning",
  "Cybersecurity",
  "Data & Analytics",
  "Product & Design",
  "Cloud Infrastructure & DevOps",
  "Quality Engineering",
  "Growth & Strategy",
];

function applyHref(role: string): string {
  return `?role=${encodeURIComponent(role)}#apply`;
}

function selectRole(event: React.MouseEvent<HTMLAnchorElement>, category: string, role: string) {
  event.preventDefault();
  window.dispatchEvent(
    new CustomEvent("topnotch:select-role", { detail: { category, role } }),
  );
  window.history.replaceState(null, "", applyHref(role));
  document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
}

export function OpenRoles() {
  return (
    <section id="open-roles" className="bg-brand-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="text-center">
          <motion.p variants={fadeUp} className="text-xs font-medium uppercase tracking-widest text-brand-orange">Open positions</motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
            Find Where Your Expertise Belongs.
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-base text-brand-muted">
            Explore opportunities across our technology, product, creative and strategic teams.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mt-12">
          <motion.h3 variants={fadeUp} className="text-center font-display text-xl font-semibold text-brand-blue">Departments</motion.h3>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {DEPARTMENTS.map((department) => (
              <motion.span key={department} variants={fadeUp} className="rounded-full bg-white px-5 py-2 text-sm font-medium text-brand-blue shadow-sm">
                {department}
              </motion.span>
            ))}
          </div>
          <motion.p variants={fadeUp} className="mx-auto mt-10 max-w-2xl text-center text-sm text-brand-muted">
            These roles build our 500-slot talent bench for project-based work: brands outside
            Nigeria who need developers and specialists in Nigeria. Apply once below, interview
            with us, and when a matching client project comes in we reach out and assign you.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mt-16">
          <motion.p variants={fadeUp} className="text-center text-xs font-medium uppercase tracking-widest text-brand-orange">
            Open roles directory
          </motion.p>
          <motion.h3 variants={fadeUp} className="mt-3 text-center font-display text-2xl font-semibold text-brand-blue sm:text-3xl">
            Current Recruitment Categories
          </motion.h3>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-center text-sm text-brand-muted">
            Proposed openings we are currently recruiting into the talent pool. Choose the role
            that matches your expertise and apply below.
          </motion.p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {ROLE_CATEGORIES.map(({ category, roles }) => (
              <motion.div
                key={category}
                variants={fadeUp}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <h4 className="font-display text-lg font-semibold text-brand-blue">{category}</h4>
                <ul className="mt-4 divide-y divide-gray-100">
                  {roles.map((role) => (
                    <li key={role}>
                      <a
                        href={applyHref(role)}
                        onClick={(event) => selectRole(event, category, role)}
                        className="group flex items-center justify-between gap-4 py-3 text-sm font-medium text-brand-blue transition-colors hover:text-brand-orange"
                      >
                        <span>{role}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-orange">
                          Apply
                          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
