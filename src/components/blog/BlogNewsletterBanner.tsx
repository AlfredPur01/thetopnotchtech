"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { fadeUp } from "@/styles/animations";

export function BlogNewsletterBanner() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const email = new FormData(e.currentTarget).get("email");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(r.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="blog-newsletter" className="bg-brand-blue py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8"
      >
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-start">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
            <Send size={20} />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Stay Ahead of What&apos;s Changing.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80">
              Receive practical insights on technology, business innovation and digital growth
              directly in your inbox. No unnecessary noise. Just meaningful perspectives and
              information relevant to the decisions businesses face.
            </p>
          </div>
        </div>

        {status === "success" ? (
          <p role="status" className="max-w-md text-sm text-white">
            <strong>You&apos;re Connected.</strong> Thank you for subscribing to our insights.
            Look forward to practical perspectives on technology, innovation and digital business
            growth.
          </p>
        ) : (
          <form onSubmit={submit} className="w-full max-w-md">
            <div className="flex gap-2">
              <label htmlFor="blog-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="blog-newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full rounded-md border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="shrink-0 rounded-md bg-brand-orange px-6 py-2.5 font-medium text-white transition-colors duration-200 hover:bg-brand-navy disabled:opacity-60"
              >
                Subscribe to Our Insights
              </button>
            </div>
            {status === "error" && (
              <p role="alert" className="mt-3 text-sm text-white">
                We Couldn&apos;t Complete Your Request. Please try submitting your information
                again. If the issue continues, contact our team through the available contact
                channels.
              </p>
            )}
          </form>
        )}
      </motion.div>
    </section>
  );
}
