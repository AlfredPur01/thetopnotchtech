"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, staggerContainer } from "@/styles/animations";

import { JOB_CATEGORIES } from "@/data/jobs";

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

export function OpenRoles() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const visibleCategories = JOB_CATEGORIES.map(({ category: cat, jobs }) => ({
    category: cat,
    jobs: jobs.filter(
      (job) =>
        (category === "All categories" || cat === category) &&
        (job.title.toLowerCase().includes(query.toLowerCase()) ||
          job.specialization.toLowerCase().includes(query.toLowerCase())),
    ),
  })).filter(({ jobs }) => jobs.length > 0);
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

          <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-[2fr_1fr]">
            <div>
              <label htmlFor="role-search" className="sr-only">Search roles</label>
              <input
                id="role-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roles or specializations…"
                className="w-full rounded border bg-white p-3"
              />
            </div>
            <div>
              <label htmlFor="role-category" className="sr-only">Filter by category</label>
              <select
                id="role-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded border bg-white p-3"
              >
                <option>All categories</option>
                {JOB_CATEGORIES.map(({ category: cat }) => (
                  <option key={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          {visibleCategories.length === 0 && (
            <p className="mt-10 text-center text-sm text-brand-muted">
              No roles match your search. Try another keyword, or join our talent network below.
            </p>
          )}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {visibleCategories.map(({ category, jobs }) => (
              <motion.div
                key={category}
                variants={fadeUp}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
              >
                <h4 className="font-display text-lg font-semibold text-brand-blue">{category}</h4>
                <ul className="mt-4 divide-y divide-gray-100">
                  {jobs.map((job) => (
                    <li key={job.slug}>
                      <Link
                        href={`/careers/${job.slug}`}
                        className="group flex items-center justify-between gap-4 py-3 text-sm font-medium text-brand-blue transition-colors hover:text-brand-orange"
                      >
                        <span>{job.title}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-orange">
                          View role
                          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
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
