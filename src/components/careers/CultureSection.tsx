"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BLUR_DATA_URL } from "@/lib/utils";
import { fadeUp, slideInRight, staggerContainer } from "@/styles/animations";

const VALUES = [
  { title: "Technical competence", description: "A deep understanding of your discipline and the ability to apply your knowledge to real-world challenges." },
  { title: "Ownership mentality", description: "The ability to take responsibility for your decisions, commitments and the quality of your output." },
  { title: "Intellectual curiosity", description: "A willingness to investigate unfamiliar problems, question assumptions and continuously improve." },
  { title: "Engineering discipline", description: "An appreciation for maintainability, reliability, security, documentation and sustainable development practices." },
  { title: "Commercial understanding", description: "The ability to understand why a product or solution matters beyond its technical implementation." },
  { title: "Effective collaboration", description: "Clear communication and a willingness to work across professional disciplines toward shared objectives." },
];

export function CultureSection() {
  return (
    <section id="culture" className="bg-brand-light py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.p variants={fadeUp} className="text-xs font-medium uppercase tracking-widest text-brand-orange">Our culture</motion.p>
            <motion.h2 variants={fadeUp} className="mt-4 font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
              We Are Building More Than a Technology Company.
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-base text-brand-muted">
              We are building an environment where intelligent people can contribute to meaningful
              projects, challenge conventional approaches and develop solutions that make a difference.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-base text-brand-muted">
              We value depth over superficial knowledge, initiative over dependency and thoughtful
              execution over unnecessary activity.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-base text-brand-muted">
              Your contribution matters because the systems, products and experiences we build carry
              real implications for the businesses and people who use them.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/global/product-engineering.svg" alt="Diverse product engineers and designers collaborating in a modern studio" fill placeholder="blur" blurDataURL={BLUR_DATA_URL} className="object-cover" />
          </motion.div>
        </div>

        <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-20 text-center font-display text-2xl font-semibold text-brand-blue sm:text-3xl">
          What we value in our people
        </motion.h3>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value) => (
            <motion.div key={value.title} variants={fadeUp} className="rounded-2xl bg-white p-8 shadow-sm">
              <h4 className="font-display text-lg font-semibold text-brand-blue">{value.title}</h4>
              <p className="mt-2 text-sm text-brand-muted">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
