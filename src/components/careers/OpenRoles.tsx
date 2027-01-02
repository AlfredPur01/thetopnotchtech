"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface OpenRole {
  title: string;
  department: string;
  type: "Full-time" | "Contract" | "Remote";
  location: string;
  description: string;
}

const OPEN_ROLES: OpenRole[] = [];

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

const TYPE_BADGE_STYLES: Record<OpenRole["type"], string> = {
  "Full-time": "bg-brand-blue/10 text-brand-blue",
  Contract: "bg-brand-orange/10 text-brand-orange",
  Remote: "bg-green-100 text-green-700",
};

function mailtoHref(role: string): string {
  const subject = encodeURIComponent(`Application: ${role}`);
  return `mailto:careers@topnotchtech.com?subject=${subject}`;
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
          <motion.div variants={fadeUp} className="mt-10 text-center">
            <Link href="#apply" className="inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-orange-600">
              View Available Positions
            </Link>
            <p className="mx-auto mt-6 max-w-2xl text-sm text-brand-muted">
              Alongside named openings, we maintain a 500-slot talent bench for project-based roles:
              brands outside Nigeria who need developers and specialists in Nigeria. Apply once below,
              interview with us, and when a matching client project comes in we reach out and assign you.
            </p>
          </motion.div>
        </motion.div>

        {OPEN_ROLES.length === 0 ? (
          <p className="mt-12 text-center text-sm text-brand-muted">
            No named open roles right now — join the talent bench below or send us an open application.
          </p>
        ) : (
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mt-12 space-y-6">
            {OPEN_ROLES.map((role) => (
              <motion.div key={role.title} variants={fadeUp} className="flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold text-brand-blue">{role.title}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${TYPE_BADGE_STYLES[role.type]}`}>{role.type}</span>
                  </div>
                  <p className="mt-1 text-sm text-brand-muted">
                    {role.department} &middot;{" "}
                    <span className="inline-flex items-center gap-1"><MapPin size={14} />{role.location}</span>
                  </p>
                  <p className="mt-2 max-w-2xl text-sm text-brand-muted">{role.description}</p>
                </div>
                <Link href={mailtoHref(role.title)} className="shrink-0 rounded-md bg-brand-orange px-6 py-3 text-center font-medium text-white transition-colors duration-200 hover:bg-orange-600">
                  Apply Now
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
