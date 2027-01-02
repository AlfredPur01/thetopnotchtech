"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/styles/animations";

export function WhyWorkWithUs() {
  return (
    <section id="why-work-with-us" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.p variants={fadeUp} className="text-xs font-medium uppercase tracking-widest text-brand-orange">Why build with us?</motion.p>
          <motion.h2 variants={fadeUp} className="mt-4 font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
            Work on Problems Worth Solving.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-base text-brand-muted">
            At Topnotch Tech, our work spans product development, digital transformation, artificial
            intelligence, cybersecurity, data intelligence and creative strategy.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 text-base text-brand-muted">
            You will have the opportunity to contribute your expertise within multidisciplinary teams
            working on diverse technology and business challenges.
          </motion.p>
          <motion.p variants={fadeUp} className="mt-4 text-base text-brand-muted">
            We aim to foster an environment where meaningful contribution, professional growth and
            accountability are valued.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
