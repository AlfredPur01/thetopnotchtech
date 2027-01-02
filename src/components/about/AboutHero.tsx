"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";
import { BLUR_DATA_URL } from "@/lib/utils";
import { fadeUp, scaleIn, slideInRight, staggerContainer } from "@/styles/animations";

export function AboutHero() {
  return (
    <section id="about-hero" className="overflow-hidden bg-white pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.p
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-widest text-brand-orange"
          >
            TECHNOLOGY. STRATEGY. EXECUTION.
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-4xl font-semibold text-brand-navy sm:text-5xl"
          >
            We Believe Technology Should <span className="text-brand-blue">Move Businesses Forward.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-base text-brand-muted">
            From ambitious startups launching their first product to established businesses transforming their operations, we bring together software engineering, brand strategy, artificial intelligence and digital growth to turn complex business challenges into lasting competitive advantages.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-4 text-base text-brand-muted">
            Based in Nigeria and built with a global perspective, Topnotch Tech works with founders and businesses across Africa, North America, Europe and other international markets through one coordinated execution system.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={slideInRight}
          className="relative"
        >
          <Image
            src="/images/global/global-leadership.svg"
            alt="International technology leaders collaborating around a strategy table"
            width={640}
            height={480}
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
            priority
            className="h-auto w-full rounded-2xl"
          />

          <motion.div
            variants={scaleIn}
            className="absolute -right-4 top-6 w-56 rounded-xl bg-brand-navy p-5 text-white shadow-lg sm:-right-8"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <Target size={18} />
            </span>
            <p className="mt-3 font-display text-sm font-semibold">Our Mission</p>
            <p className="mt-1 text-xs text-white/80">
              To solve the underlying business challenges behind technology, brand and growth — not merely their symptoms.
            </p>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="absolute -bottom-6 -left-4 w-56 rounded-xl bg-white p-5 shadow-lg sm:-left-8"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange/10 text-brand-orange">
              <Eye size={18} />
            </span>
            <p className="mt-3 font-display text-sm font-semibold text-brand-blue">
              Our Vision
            </p>
            <p className="mt-1 text-xs text-brand-muted">
              To be the strategic technology partner behind our clients’ next stage of growth.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
