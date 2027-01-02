import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, BarChart3, Bot, CheckCircle2, Cloud, Code2, Compass, Globe,
  Megaphone, Palette, PenTool, ShieldCheck, Smartphone,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { SERVICE_PAGES, getServicePage } from "@/data/service-pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  const slugs = new Set([
    ...SERVICE_PAGES.map((s) => s.slug),
    ...SERVICES.map((s) => s.slug),
  ]);
  return [...slugs].map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = getServicePage(params.slug);
  if (page) {
    return {
      title: `${page.name} | Topnotch Tech Innovations`,
      description: page.headline,
    };
  }
  const legacy = SERVICES.find((s) => s.slug === params.slug);
  return {
    title: legacy ? `${legacy.title} | Topnotch Tech` : "Service",
    description: legacy?.desc,
  };
}

// Per-service visual identity, derived only from the brand tokens
// (logo blue #0F33A5, bright blue #0070FD, accent orange #C2410C, navy).
const SERVICE_VISUALS: Record<string, { icon: typeof Code2; hero: string; eyebrow: string; chip: string; motif: string }> = {
  "software-development": { icon: Code2, hero: "bg-brand-navy text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "Architecture · APIs · Systems" },
  "web-development": { icon: Globe, hero: "bg-brand-light", eyebrow: "text-brand-orange", chip: "bg-white text-brand-blue", motif: "Messaging · Performance · Conversion" },
  "mobile-app-development": { icon: Smartphone, hero: "bg-brand-blue text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "iOS · Android · Cross-platform" },
  "product-design": { icon: PenTool, hero: "bg-white", eyebrow: "text-brand-orange", chip: "bg-brand-light text-brand-blue", motif: "Research · Journeys · Design systems" },
  branding: { icon: Palette, hero: "bg-brand-light", eyebrow: "text-brand-orange", chip: "bg-white text-brand-blue", motif: "Positioning · Identity · Messaging" },
  "digital-marketing": { icon: Megaphone, hero: "bg-brand-navy text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "Acquisition · SEO · Analytics" },
  "ai-automation": { icon: Bot, hero: "bg-brand-blue text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "LLMs · RAG · Intelligent workflows" },
  cybersecurity: { icon: ShieldCheck, hero: "bg-brand-navy text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "Assess · Protect · Respond" },
  "data-analytics": { icon: BarChart3, hero: "bg-brand-light", eyebrow: "text-brand-orange", chip: "bg-white text-brand-blue", motif: "Pipelines · Dashboards · Decisions" },
  "cloud-devops": { icon: Cloud, hero: "bg-brand-blue text-white", eyebrow: "text-white/70", chip: "bg-white/10 text-white", motif: "Infrastructure · CI/CD · Observability" },
  "technology-consulting": { icon: Compass, hero: "bg-white", eyebrow: "text-brand-orange", chip: "bg-brand-light text-brand-blue", motif: "Strategy · Roadmaps · Transformation" },
};

const APPROACH = [
  ["Diagnose", "Understand the business problem, constraints and success measures before proposing technology."],
  ["Architect", "Design the solution, scope and delivery plan with transparent investment and milestones."],
  ["Engineer", "Build in focused iterations with regular progress demonstrations."],
  ["Activate", "Launch, train and support adoption across your team and customers."],
  ["Optimize", "Measure outcomes and improve against agreed objectives."],
];

export default function ServicePage({ params }: { params: { slug: string } }) {
  const page = getServicePage(params.slug);
  if (!page) {
    const legacy = SERVICES.find((s) => s.slug === params.slug);
    if (!legacy) notFound();
    return (
      <main className="mx-auto max-w-4xl px-4 pb-20 pt-32 md:pt-40">
        <p className="font-semibold text-brand-orange">{legacy.price}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-blue">{legacy.title}</h1>
        <p className="mt-5 text-lg text-brand-muted">{legacy.desc}</p>
        <ul className="mt-8 space-y-3">
          {legacy.points.map((point) => (
            <li key={point} className="flex gap-3 text-brand-muted">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link className="rounded-md bg-brand-orange px-6 py-3 font-medium text-white hover:bg-brand-navy" href="/contact">
            Discuss Your Project
          </Link>
          <Link className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue hover:bg-brand-light" href="/pricing">
            See pricing
          </Link>
        </div>
      </main>
    );
  }

  const visual = SERVICE_VISUALS[page.slug] ?? SERVICE_VISUALS["software-development"];
  const darkHero = visual.hero.includes("text-white");
  return (
    <main className="bg-white">
      <JsonLd data={[serviceJsonLd(page), breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Services",path:"/services"},{name:page.name,path:`/services/${page.slug}`}])]} />
      <section className={`${visual.hero} pb-16 pt-32 md:pt-40`}>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${visual.chip}`}>
              <visual.icon size={22} aria-hidden />
            </span>
            <p className={`text-xs font-medium uppercase tracking-widest ${visual.eyebrow}`}>
              {page.name}
            </p>
          </div>
          <h1 className={`mt-5 font-display text-4xl font-semibold sm:text-5xl ${darkHero ? "text-white" : "text-brand-blue"}`}>
            {page.headline}
          </h1>
          <p className={`mt-3 text-sm font-medium uppercase tracking-widest ${visual.eyebrow}`}>{visual.motif}</p>
          <p className={`mt-6 max-w-2xl leading-relaxed ${darkHero ? "text-gray-200" : "text-brand-muted"}`}>{page.solution}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy">
              Discuss Your Project <ArrowRight size={16} />
            </Link>
            <Link href="/pricing" className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-white">
              See Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-brand-blue">The business problem</h2>
          <p className="mt-4 leading-relaxed text-brand-muted">{page.problem}</p>
          <h2 className="mt-10 font-display text-2xl font-semibold text-brand-blue">
            What it costs to leave unresolved
          </h2>
          <p className="mt-4 leading-relaxed text-brand-muted">{page.consequences}</p>
          <h2 className="mt-10 font-display text-2xl font-semibold text-brand-blue">Our solution</h2>
          <p className="mt-4 leading-relaxed text-brand-muted">{page.solution}</p>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">
            Capabilities and deliverables
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {page.capabilities.map((capability, i) => (
              <li key={capability} className="flex items-baseline gap-3 rounded-xl bg-brand-light px-4 py-3 text-brand-muted">
                <span className="font-display text-sm font-semibold text-brand-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{capability}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">Who this is for</h2>
          <p className="mt-4 leading-relaxed text-brand-muted">{page.idealCustomer}</p>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">
            Delivery approach
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {APPROACH.map(([title, text], i) => (
              <div key={title} className="rounded-2xl border border-gray-100 bg-brand-light p-5">
                <p className="font-display text-xl font-semibold text-brand-orange">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display font-semibold text-brand-blue">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-muted">{text}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">
            Technology considerations
          </h2>
          <p className="mt-4 leading-relaxed text-brand-muted">{page.technology}</p>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">
            Risk reduction
          </h2>
          <p className="mt-4 leading-relaxed text-brand-muted">
            Senior-led execution, transparent project scope, milestone-based delivery and regular
            progress demonstrations. Ownership of agreed project assets is established in the
            engagement agreement, and confidentiality arrangements can be put in place before
            sensitive information is exchanged. See our{" "}
            <Link href="/case-studies" className="text-brand-orange hover:underline">
              case studies
            </Link>{" "}
            for how we approach real problems, with illustrative capability studies clearly
            labelled.
          </p>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">
            Frequently asked questions
          </h2>
          <div className="mt-5 divide-y divide-gray-100">
            {page.faqs.map(([question, answer]) => (
              <section key={question} className="py-5">
                <h3 className="font-display font-semibold text-brand-blue">{question}</h3>
                <p className="mt-2 leading-relaxed text-brand-muted">{answer}</p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-brand-navy p-8 text-center text-white">
            <h2 className="font-display text-2xl font-semibold">
              Ready to discuss {page.name.toLowerCase()}?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300">
              Tell us what you are building and where you want your business to go. We will help
              you determine the most appropriate next step.
            </p>
            <Link href="/contact" className="mt-6 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-blue">
              Book a Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
