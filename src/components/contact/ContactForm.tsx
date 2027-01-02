"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const GOALS = [
  "Build a software product or SaaS platform",
  "Develop or redesign a website",
  "Launch a mobile application",
  "Validate and develop an MVP",
  "Improve product design and user experience",
  "Develop or reposition a brand",
  "Improve marketing and customer acquisition",
  "Introduce AI or automation",
  "Strengthen cybersecurity",
  "Improve cloud or technology infrastructure",
  "Develop data intelligence capabilities",
  "Extend an existing technology team",
  "Explore technology consulting",
  "Something else",
];

const INVESTMENTS = [
  "Under $2,500",
  "$2,500–$5,000",
  "$5,000–$10,000",
  "$10,000–$20,000",
  "$20,000–$50,000",
  "$50,000–$100,000",
  "$100,000+",
  "African market — locally scoped engagement",
  "Investment not yet finalized",
];

const TIMELINES = [
  "As soon as possible",
  "Within 30 days",
  "Within 1–3 months",
  "Within 3–6 months",
  "Exploring possibilities",
];

const inputClass = "w-full rounded border p-3";
const labelClass = "block text-sm font-medium text-brand-blue";

const ENGAGEMENTS: Record<string, { label: string; goal: string; investment: string }> = {
  "brand-sprint": { label: "Brand Architecture Sprint ($2,500–$5,000)", goal: "Develop or reposition a brand", investment: "$2,500–$5,000" },
  website: { label: "Conversion-Focused Website ($3,500–$9,000)", goal: "Develop or redesign a website", investment: "$5,000–$10,000" },
  mvp: { label: "Product Launch & MVP Engineering ($7,500–$20,000)", goal: "Validate and develop an MVP", investment: "$10,000–$20,000" },
  growth: { label: "Strategic Growth Partnership ($1,500–$4,000/month)", goal: "Improve marketing and customer acquisition", investment: "$2,500–$5,000" },
  "ai-automation": { label: "AI & Automation Assessment (from $2,000)", goal: "Introduce AI or automation", investment: "Under $2,500" },
  pod: { label: "Dedicated Product Engineering Team ($4,000–$8,000/month)", goal: "Extend an existing technology team", investment: "$5,000–$10,000" },
};

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [engagement, setEngagement] = useState("");
  const [goal, setGoal] = useState("");
  const [investment, setInvestment] = useState("");

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("engagement") ?? "";
    const preset = ENGAGEMENTS[key];
    if (preset) {
      setEngagement(preset.label);
      setGoal(preset.goal);
      setInvestment(preset.investment);
    }
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const body = { ...Object.fromEntries(new FormData(e.currentTarget).entries()), engagement };
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setStatus(r.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id="contact-form" className="rounded-2xl border border-gray-100 bg-brand-light p-8">
        <h2 className="font-display text-2xl font-semibold text-brand-blue">
          Your Project Enquiry Has Been Received.
        </h2>
        <p className="mt-4 leading-relaxed text-brand-muted">
          Thank you for telling us about your business and what you are looking to accomplish. Our
          team will review your requirements and contact you with the appropriate next steps. In
          the meantime, you can explore our work and learn more about our approach to technology
          and business growth.
        </p>
        <Link
          href="/portfolio"
          className="mt-6 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
        >
          Explore Our Work
        </Link>
      </div>
    );
  }

  return (
    <div id="contact-form">
      <h2 className="font-display text-3xl font-semibold text-brand-blue">
        Tell Us What You Are Building.
      </h2>
      <p className="mt-3 text-brand-muted">
        The more clearly we understand your objectives, the more effectively we can determine how
        to approach your requirements.
      </p>
      {engagement && (
        <p className="mt-6 rounded-md border border-brand-orange/30 bg-brand-orange/10 px-4 py-3 text-sm text-brand-blue">
          Selected engagement: <strong>{engagement}</strong>
        </p>
      )}
      <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>Full name</label>
          <input id="fullName" required name="fullName" placeholder="Enter your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Work email</label>
          <input id="email" required type="email" name="email" placeholder="Enter your business or preferred email address" className={inputClass} />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Company or organization</label>
          <input id="company" name="company" placeholder="Tell us about your business" className={inputClass} />
        </div>
        <div>
          <label htmlFor="website" className={labelClass}>Website or product link — optional</label>
          <input id="website" name="website" placeholder="Share an existing website or product, if available" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="goal" className={labelClass}>What are you looking to accomplish?</label>
          <select id="goal" required name="goal" className={inputClass} value={goal} onChange={(e) => setGoal(e.target.value)}>
            <option value="" disabled>Select an option</option>
            {GOALS.map((goal) => (
              <option key={goal}>{goal}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="investment" className={labelClass}>Estimated project investment</label>
          <select id="investment" required name="investment" className={inputClass} value={investment} onChange={(e) => setInvestment(e.target.value)}>
            <option value="" disabled>Select a range</option>
            {INVESTMENTS.map((range) => (
              <option key={range}>{range}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className={labelClass}>Preferred timeline</label>
          <select id="timeline" required name="timeline" className={inputClass} defaultValue="">
            <option value="" disabled>Select a timeline</option>
            {TIMELINES.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Tell us about your challenge or project
          </label>
          <textarea
            id="message"
            required
            name="message"
            rows={6}
            placeholder="What are you trying to achieve? What difficulties are you currently experiencing? What would a successful outcome look like?"
            className={inputClass}
          />
        </div>
        <button
          disabled={status === "sending"}
          className="rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy disabled:opacity-60 sm:col-span-2"
        >
          {status === "sending" ? "Submitting…" : "Request Your Project Assessment"}
        </button>
        <p className="text-xs text-brand-muted sm:col-span-2">
          Your information will be handled in accordance with our{" "}
          <Link href="/privacy" className="underline">privacy policy</Link>.
        </p>
        {status === "error" && (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">
            <p className="font-semibold">We Couldn&apos;t Complete Your Request.</p>
            <p className="mt-1">
              Please try submitting your information again. If the issue continues, contact our
              team through the available contact channels, or email info@topnotchtech.com.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
