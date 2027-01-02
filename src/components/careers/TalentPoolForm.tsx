"use client";

import { useEffect, useState } from "react";

export const TRACKS = [
  "Backend Engineering",
  "Frontend Engineering",
  "Web Engineering (Full-stack)",
  "Mobile Engineering",
  "AI / Automation Engineering",
  "Cybersecurity",
  "Data & Analytics",
  "Product Design (UI/UX)",
  "Brand & Graphic Design",
  "Digital Marketing / SEO",
  "Content & Video",
  "Project / Product Management",
  "QA Engineering",
  "DevOps / Cloud",
];

const CATEGORY_TRACKS: Record<string, string> = {
  "Frontend Engineering": "Frontend Engineering",
  "Backend & Platform Engineering": "Backend Engineering",
  "Mobile Engineering": "Mobile Engineering",
  "Artificial Intelligence": "AI / Automation Engineering",
  Cybersecurity: "Cybersecurity",
  "Data & Analytics": "Data & Analytics",
  "Infrastructure & Quality": "DevOps / Cloud",
};

function trackForRole(category: string, role: string): string | undefined {
  if (category === "Product & Design") {
    return role.includes("Product Manager")
      ? "Project / Product Management"
      : "Product Design (UI/UX)";
  }
  if (category === "Infrastructure & Quality" && role.includes("QA")) {
    return "QA Engineering";
  }
  return CATEGORY_TRACKS[category];
}

export function TalentPoolForm() {
  const [msg, setMsg] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [track, setTrack] = useState(TRACKS[0]);
  const [level, setLevel] = useState("Junior");

  useEffect(() => {
    function applyRole(category: string, role: string) {
      if (!role) return;
      setSelectedRole(role);
      const mappedTrack = trackForRole(category, role);
      if (mappedTrack) setTrack(mappedTrack);
      if (role.startsWith("Senior")) setLevel("Senior");
      else if (role.startsWith("Mid-Level")) setLevel("Mid-level");
    }

    const roleParam = new URLSearchParams(window.location.search).get("role");
    if (roleParam) applyRole("", roleParam);

    function onSelectRole(event: Event) {
      const detail = (event as CustomEvent<{ category: string; role: string }>).detail;
      if (detail) applyRole(detail.category, detail.role);
    }
    window.addEventListener("topnotch:select-role", onSelectRole);
    return () => window.removeEventListener("topnotch:select-role", onSelectRole);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = { ...Object.fromEntries(f.entries()), role: selectedRole };
    const r = await fetch("/api/careers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setMsg(
      r.ok
        ? "Application received. We review talent-pool applications as roles open and reply to shortlisted candidates."
        : "Could not submit right now — email careers@topnotchtech.com with your track and portfolio link.",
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
        {selectedRole && (
          <p className="mt-6 rounded-md border border-brand-orange/30 bg-brand-orange/10 px-4 py-3 text-sm text-brand-blue">
            Applying for: <strong>{selectedRole}</strong> (talent-pool opening){" "}
            <button
              type="button"
              onClick={() => setSelectedRole("")}
              className="ml-2 font-medium text-brand-orange underline"
            >
              Clear
            </button>
          </p>
        )}
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <input required name="fullName" placeholder="Full name" className="rounded border p-3" />
          <input required type="email" name="email" placeholder="Email" className="rounded border p-3" />
          <input name="phone" placeholder="Phone / WhatsApp" className="rounded border p-3" />
          <input name="location" placeholder="Location & timezone" className="rounded border p-3" />
          <select
            required
            name="track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="rounded border p-3"
          >
            {TRACKS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <select
            name="level"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded border p-3"
          >
            <option>Junior</option>
            <option>Mid-level</option>
            <option>Senior</option>
            <option>Lead</option>
          </select>
          <input name="portfolio" placeholder="Portfolio / GitHub / LinkedIn URL" className="rounded border p-3" />
          <textarea
            required
            name="message"
            placeholder="Your strongest work, stack/skills, availability"
            className="rounded border p-3"
            rows={5}
          />
          <button className="rounded-md bg-brand-orange px-6 py-3 text-white">
            Submit application
          </button>
          {msg && <p role="status">{msg}</p>}
        </form>
      </div>
    </section>
  );
}
