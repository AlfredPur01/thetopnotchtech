"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const inputClass = "w-full rounded border p-3";
const labelClass = "block text-sm font-medium text-brand-blue";

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function ToolCard({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-display text-2xl font-semibold text-brand-blue">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted">{description}</p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function Checklist({
  items,
  verdicts,
}: {
  items: string[];
  verdicts: [number, string][];
}) {
  const [checked, setChecked] = useState<boolean[]>(items.map(() => false));
  const score = Math.round((checked.filter(Boolean).length / items.length) * 100);
  const verdict = [...verdicts].reverse().find(([min]) => score >= min)?.[1] ?? verdicts[0][1];
  return (
    <div>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={item}>
            <label className="flex items-start gap-3 text-sm text-brand-muted">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={(e) =>
                  setChecked(checked.map((c, j) => (j === i ? e.target.checked : c)))
                }
                className="mt-0.5"
              />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-5" aria-live="polite">
        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full bg-brand-orange transition-all" style={{ width: `${score}%` }} />
        </div>
        <p className="mt-2 text-sm text-brand-blue">
          <strong>{score}%</strong> — {verdict}
        </p>
      </div>
    </div>
  );
}

export function ToolsSuite() {
  // Website revenue opportunity
  const [traffic, setTraffic] = useState(5000);
  const [conv, setConv] = useState(1.5);
  const [targetConv, setTargetConv] = useState(3);
  const [value, setValue] = useState(500);
  const currentRevenue = traffic * (conv / 100) * value;
  const potentialRevenue = traffic * (targetConv / 100) * value;

  // MVP estimator
  const [platforms, setPlatforms] = useState(1);
  const [features, setFeatures] = useState(6);
  const [integrations, setIntegrations] = useState(2);
  const [complexity, setComplexity] = useState(1);
  const mvp = useMemo(() => {
    const base = 7500 + (platforms - 1) * 3500 + Math.max(0, features - 5) * 900 + integrations * 1200;
    const low = Math.round((base * complexity) / 500) * 500;
    return { low, high: Math.round((low * 1.6) / 500) * 500 };
  }, [platforms, features, integrations, complexity]);

  // AI automation ROI
  const [hours, setHours] = useState(20);
  const [hourlyCost, setHourlyCost] = useState(25);
  const [automatable, setAutomatable] = useState(50);
  const monthlySaving = hours * 4.33 * hourlyCost * (automatable / 100);

  // Dedicated team estimator (anchored to published $4,000–$8,000/mo pod)
  const [specialists, setSpecialists] = useState(2);
  const [months, setMonths] = useState(3);
  const teamLow = 4000 + (specialists - 1) * 2500;
  const teamHigh = 8000 + (specialists - 1) * 3500;

  return (
    <div className="grid gap-8">
      <ToolCard
        id="website-revenue"
        title="Website Revenue Opportunity Calculator"
        description="Explore how changes in website traffic, conversion rates and customer value could influence your revenue opportunities. Results are estimates based on your inputs, not guaranteed outcomes."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="traffic" className={labelClass}>Monthly website visitors</label>
            <input id="traffic" type="number" min={0} value={traffic} onChange={(e) => setTraffic(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="value" className={labelClass}>Average customer value (USD)</label>
            <input id="value" type="number" min={0} value={value} onChange={(e) => setValue(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="conv" className={labelClass}>Current conversion rate (%)</label>
            <input id="conv" type="number" min={0} step={0.1} value={conv} onChange={(e) => setConv(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="targetConv" className={labelClass}>Target conversion rate (%)</label>
            <input id="targetConv" type="number" min={0} step={0.1} value={targetConv} onChange={(e) => setTargetConv(Number(e.target.value))} className={inputClass} />
          </div>
        </div>
        <p className="mt-5 text-sm text-brand-blue" aria-live="polite">
          Estimated monthly revenue now: <strong>{money(currentRevenue)}</strong>. At your target
          conversion rate: <strong>{money(potentialRevenue)}</strong> — an estimated opportunity
          of <strong>{money(Math.max(0, potentialRevenue - currentRevenue))} per month</strong>.
        </p>
        <Link href="/website-conversion-audit" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Estimate Your Website Opportunity →
        </Link>
      </ToolCard>

      <ToolCard
        id="mvp-estimator"
        title="MVP Investment Estimator"
        description="Explore an indicative investment range based on your proposed product's features, platforms, integrations and technical complexity. This is an estimate to support planning, not a quotation."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="platforms" className={labelClass}>Platforms (web, iOS, Android…)</label>
            <input id="platforms" type="number" min={1} max={4} value={platforms} onChange={(e) => setPlatforms(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="features" className={labelClass}>Core features</label>
            <input id="features" type="number" min={1} max={40} value={features} onChange={(e) => setFeatures(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="integrations" className={labelClass}>Third-party integrations</label>
            <input id="integrations" type="number" min={0} max={20} value={integrations} onChange={(e) => setIntegrations(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="complexity" className={labelClass}>Technical complexity</label>
            <select id="complexity" value={complexity} onChange={(e) => setComplexity(Number(e.target.value))} className={inputClass}>
              <option value={0.8}>Standard</option>
              <option value={1}>Moderate</option>
              <option value={1.4}>Advanced (real-time, AI, complex data)</option>
            </select>
          </div>
        </div>
        <p className="mt-5 text-sm text-brand-blue" aria-live="polite">
          Indicative MVP investment range:{" "}
          <strong>
            {money(mvp.low)} – {money(mvp.high)}
          </strong>
          . Final scope and investment are established during discovery.
        </p>
        <Link href="/contact" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Estimate Your MVP Investment →
        </Link>
      </ToolCard>

      <ToolCard
        id="project-readiness"
        title="Software Project Readiness Assessment"
        description="Evaluate whether your product requirements, business model and technology objectives are sufficiently defined for development."
      >
        <Checklist
          items={[
            "We can describe the problem and target customer clearly.",
            "Core features for a first release are defined and prioritized.",
            "We know how the product will make or save money.",
            "Budget range and decision-makers are identified.",
            "Existing brand, content or technical assets are available.",
            "Success metrics for launch are agreed.",
          ]}
          verdicts={[
            [0, "Start with discovery: clarify the problem, customer and first-release scope before building."],
            [50, "Getting ready: a focused discovery sprint can close the remaining gaps."],
            [85, "Ready to scope: you have enough clarity for a structured proposal."],
          ]}
        />
        <Link href="/contact" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Assess Your Project Readiness →
        </Link>
      </ToolCard>

      <ToolCard
        id="ai-roi"
        title="AI Automation ROI Estimator"
        description="Identify repetitive workflows and estimate what intelligent automation could save. Estimates only; actual savings depend on workflow design and adoption."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="hours" className={labelClass}>Repetitive hours per week</label>
            <input id="hours" type="number" min={0} value={hours} onChange={(e) => setHours(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="hourlyCost" className={labelClass}>Average hourly cost (USD)</label>
            <input id="hourlyCost" type="number" min={0} value={hourlyCost} onChange={(e) => setHourlyCost(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="automatable" className={labelClass}>Share realistically automatable (%)</label>
            <input id="automatable" type="number" min={0} max={100} value={automatable} onChange={(e) => setAutomatable(Number(e.target.value))} className={inputClass} />
          </div>
        </div>
        <p className="mt-5 text-sm text-brand-blue" aria-live="polite">
          Estimated saving: <strong>{money(monthlySaving)} per month</strong> (
          {money(monthlySaving * 12)} per year), before implementation and running costs. Our AI
          &amp; Automation Assessment starts from $2,000 and maps the highest-value workflows
          first.
        </p>
        <Link href="/services/ai-automation" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Discover Your Automation Opportunities →
        </Link>
      </ToolCard>

      <ToolCard
        id="digital-transformation"
        title="Digital Transformation Readiness Assessment"
        description="Evaluate the relationship between your existing technology, organizational processes and future business objectives."
      >
        <Checklist
          items={[
            "Core business processes are documented.",
            "Customer data lives in connected systems, not spreadsheets alone.",
            "Leadership has agreed digital priorities for the next 12 months.",
            "Staff have the tools and training to adopt new systems.",
            "We measure operational performance with current data.",
            "Security and access control are actively managed.",
          ]}
          verdicts={[
            [0, "Foundation stage: document processes and connect core data before major investment."],
            [50, "Developing: targeted modernization can unlock measurable gains."],
            [85, "Advanced: focus on optimization, automation and intelligence."],
          ]}
        />
        <Link href="/contact" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Assess Your Digital Readiness →
        </Link>
      </ToolCard>

      <ToolCard
        id="cybersecurity-checklist"
        title="Cybersecurity Readiness Checklist"
        description="Review foundational security practices and identify areas within your organization's digital environment that may require further assessment. This checklist is not a security audit."
      >
        <Checklist
          items={[
            "Multi-factor authentication is enforced for key accounts.",
            "Software and dependencies are patched on a schedule.",
            "Backups are automated and restore-tested.",
            "Access follows least-privilege and is reviewed regularly.",
            "Security events are monitored with an incident response plan.",
            "Staff receive phishing and security awareness training.",
          ]}
          verdicts={[
            [0, "Significant gaps: address fundamentals urgently and consider a professional assessment."],
            [50, "Partial coverage: close the unchecked areas before they become incidents."],
            [85, "Strong foundations: keep testing, monitoring and improving."],
          ]}
        />
        <Link href="/services" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Review Your Security Readiness →
        </Link>
      </ToolCard>

      <ToolCard
        id="partner-assessment"
        title="Technology Partner Assessment"
        description="A quick self-check on whether your current technology partnership is supporting your growth."
      >
        <Checklist
          items={[
            "Deadlines and milestones are met predictably.",
            "Communication is clear, proactive and documented.",
            "You own or can access your code, data and design assets.",
            "Technical decisions are explained in business terms.",
            "Quality is tested before release, not after complaints.",
            "Your partner challenges weak ideas instead of only taking orders.",
          ]}
          verdicts={[
            [0, "High risk: reassess the partnership and secure ownership of your assets."],
            [50, "Mixed: address the unchecked areas explicitly, or evaluate alternatives."],
            [85, "Healthy partnership: keep the cadence and plan the next stage together."],
          ]}
        />
        <Link href="/switch-your-technology-partner" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Assess Your Technology Partner →
        </Link>
      </ToolCard>

      <ToolCard
        id="team-estimator"
        title="Dedicated Engineering Team Estimator"
        description="Indicative monthly investment for a dedicated product engineering team, anchored to our published Dedicated Product Engineering Team range of $4,000–$8,000 per month (minimum three-month engagement). Estimate only."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="specialists" className={labelClass}>Specialists needed</label>
            <input id="specialists" type="number" min={1} max={12} value={specialists} onChange={(e) => setSpecialists(Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label htmlFor="months" className={labelClass}>Engagement length (months)</label>
            <input id="months" type="number" min={3} max={24} value={months} onChange={(e) => setMonths(Number(e.target.value))} className={inputClass} />
          </div>
        </div>
        <p className="mt-5 text-sm text-brand-blue" aria-live="polite">
          Indicative range:{" "}
          <strong>
            {money(teamLow)} – {money(teamHigh)} per month
          </strong>
          , or {money(teamLow * months)} – {money(teamHigh * months)} over {months} months.
          Final composition and investment are agreed in the proposal.
        </p>
        <Link href="/extend-your-engineering-team" className="mt-4 inline-block font-medium text-brand-orange hover:underline">
          Estimate Your Dedicated Team →
        </Link>
      </ToolCard>
    </div>
  );
}
