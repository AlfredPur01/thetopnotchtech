"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { JOBS } from "@/data/jobs";

const inputClass = "w-full rounded border p-3";
const labelClass = "block text-sm font-medium text-brand-blue";

export function TalentPoolForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [position, setPosition] = useState("");
  const [cvName, setCvName] = useState("");
  const [cvSize, setCvSize] = useState(0);

  useEffect(() => {
    const roleParam = new URLSearchParams(window.location.search).get("role");
    if (roleParam) setPosition(roleParam);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    delete body.cv;
    try {
      const r = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, position, cvFileName: cvName, cvFileSize: cvSize }),
      });
      setStatus(r.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section id="apply" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl font-semibold text-brand-blue">
            Thank You for Your Interest in Topnotch Tech.
          </h2>
          <p className="mt-4 text-brand-muted">
            Your application has been received. Our recruitment team will review your information
            against the requirements of the position. Candidates progressing to the next stage
            will receive further communication.
          </p>
          <Link
            href="/careers#open-roles"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            Explore Other Opportunities
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="bg-gray-50 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-display text-3xl font-semibold text-brand-blue">
          500 talent-pool slots for project-based roles
        </h2>
        <p className="mt-3 text-brand-muted">
          We work with brands outside Nigeria who need developers and specialists in Nigeria. We
          are building a bench of 500 vetted people across backend, frontend, web, mobile, AI,
          design and marketing. Apply once, interview with us, and when a matching client project
          comes in we reach out and assign you.
        </p>
        <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={labelClass}>Full name</label>
            <input id="fullName" required name="fullName" placeholder="Full name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email address</label>
            <input id="email" required type="email" name="email" placeholder="Email address" className={inputClass} />
          </div>
          <div>
            <label htmlFor="country" className={labelClass}>Country of residence</label>
            <input id="country" required name="country" placeholder="Country of residence" className={inputClass} />
          </div>
          <div>
            <label htmlFor="position" className={labelClass}>Position being applied for</label>
            <select
              id="position"
              required
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className={inputClass}
            >
              <option value="">Select a position</option>
              <option value="Talent Network">Talent Network (no specific role yet)</option>
              {JOBS.map((job) => (
                <option key={job.slug} value={job.title}>
                  {job.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="specialization" className={labelClass}>Primary specialization</label>
            <input id="specialization" required name="specialization" placeholder="e.g. React / Next.js, Laravel, penetration testing" className={inputClass} />
          </div>
          <div>
            <label htmlFor="yearsExperience" className={labelClass}>
              Years of relevant professional experience
            </label>
            <input id="yearsExperience" required name="yearsExperience" placeholder="e.g. 6" inputMode="numeric" className={inputClass} />
          </div>
          <div>
            <label htmlFor="linkedin" className={labelClass}>LinkedIn profile</label>
            <input id="linkedin" name="linkedin" placeholder="LinkedIn profile URL" className={inputClass} />
          </div>
          <div>
            <label htmlFor="portfolio" className={labelClass}>
              GitHub, GitLab or professional portfolio
            </label>
            <input id="portfolio" name="portfolio" placeholder="GitHub / GitLab / portfolio URL" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cv" className={labelClass}>CV/resume upload</label>
            <input
              id="cv"
              name="cv"
              type="file"
              accept=".pdf,.doc,.docx"
              className={inputClass}
              onChange={(e) => { setCvName(e.target.files?.[0]?.name ?? ""); setCvSize(e.target.files?.[0]?.size ?? 0); }}
            />
            <p className="mt-1 text-xs text-brand-muted">
              File upload storage is not connected yet, so the file itself is not transmitted with
              this form. Please include your LinkedIn or portfolio link above; our recruitment
              team will request your CV by email. PDF, DOC or DOCX, up to 5 MB.
            </p>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="summary" className={labelClass}>Professional experience summary</label>
            <textarea id="summary" required name="summary" rows={4} placeholder="Your strongest work, stack/skills and relevant experience" className={inputClass} />
          </div>
          <div>
            <label htmlFor="availability" className={labelClass}>Availability or notice period</label>
            <input id="availability" name="availability" placeholder="e.g. Immediately, 2 weeks" className={inputClass} />
          </div>
          <div>
            <label htmlFor="compensation" className={labelClass}>Compensation expectations</label>
            <input id="compensation" name="compensation" placeholder="Your expected range and currency" className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="whyTopnotch" className={labelClass}>
              Why are you interested in Topnotch Tech?
            </label>
            <textarea id="whyTopnotch" required name="whyTopnotch" rows={3} className={inputClass} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="challengingProject" className={labelClass}>
              What is the most technically challenging project you have contributed to?
            </label>
            <textarea id="challengingProject" required name="challengingProject" rows={3} className={inputClass} />
            <p className="mt-1 text-xs text-brand-muted">
              Relevant work samples are welcome where available. Please do not disclose
              confidential code, client data or security-sensitive findings.
            </p>
          </div>
          <label className="flex items-start gap-3 text-sm text-brand-muted sm:col-span-2">
            <input required type="checkbox" name="consent" value="yes" className="mt-1" />
            <span>
              I consent to Topnotch Tech processing my application information in accordance with
              the recruitment privacy policy.
            </span>
          </label>
          <button
            disabled={status === "sending"}
            className="rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy disabled:opacity-60 sm:col-span-2"
          >
            {status === "sending" ? "Submitting…" : "Submit application"}
          </button>
          {status === "error" && (
            <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:col-span-2">
              <p className="font-semibold">We Couldn&apos;t Complete Your Request.</p>
              <p className="mt-1">
                Please try submitting your information again. If the issue continues, contact our
                team through the available contact channels, or email your application to
                careers@topnotchtech.com.
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
