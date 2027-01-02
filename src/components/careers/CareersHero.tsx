"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/styles/animations";

export function CareersHero() {
  return (
    <section id="careers-hero" className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.p variants={fadeUp} className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Build What Matters.
          </motion.p>
          <motion.h1 variants={fadeUp} className="mt-4 font-display text-4xl font-semibold text-brand-navy sm:text-5xl">
            Extraordinary Work Begins With <span className="text-brand-blue">Exceptional People.</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-base text-brand-muted">
            At Topnotch Tech Innovations, we are building a multidisciplinary team of engineers,
            designers, strategists and technology professionals who believe meaningful problems
            deserve intelligent solutions.
          </motion.p>
          <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-base text-brand-muted">
            We are interested in people who think critically, build deliberately, communicate
            effectively and take ownership of their work. If you are driven by technical
            excellence, intellectual curiosity and the ambition to create meaningful technology,
            there is a place for your talent in what we are building.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="#open-roles" className="rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-orange-600">
              Explore Open Positions
            </Link>
            <Link href="#apply" className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors duration-200 hover:bg-brand-blue hover:text-white">
              Join Our Talent Network
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
