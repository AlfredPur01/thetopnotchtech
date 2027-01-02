import Link from "next/link";

export const PACKAGES = [
  { id: "brand-sprint", name: "Brand Architecture Sprint", price: "$2,500–$5,000", time: "2–3 weeks", blurb: "Identity, messaging and guidelines that make you look like the obvious choice.", includes: ["Strategy & positioning", "Logo & visual identity", "Messaging & brand guidelines"] },
  { id: "website", name: "Conversion-Focused Website", price: "$3,500–$9,000", time: "3–6 weeks", blurb: "A fast, credible website built around one job: turning visitors into enquiries.", includes: ["UX, copy structure & design", "Build, CMS & analytics", "Launch support & training"] },
  { id: "mvp", name: "Product Launch & MVP Engineering", price: "$7,500–$20,000", time: "4–8 weeks", blurb: "A real, usable first product — scoped tightly, demoed weekly, ready for users.", includes: ["Product scope & UI/UX", "Web or mobile build", "Weekly live demos"] },
  { id: "growth", name: "Strategic Growth Partnership", price: "$1,500–$4,000/mo", time: "Monthly", blurb: "SEO, content, ads and social run as one system, reported against leads and sales.", includes: ["Channel strategy & execution", "Creative & landing pages", "Monthly results report"] },
  { id: "ai-automation", name: "AI & Automation Assessment", price: "Audit from $2,000", time: "Audit first", blurb: "We find the hours AI can genuinely save, then build it. Audit fee credited toward the build.", includes: ["Workflow & opportunity audit", "Builds from $5,000", "Team handover & docs"] },
  { id: "pod", name: "Dedicated Product Engineering Team", price: "$4,000–$8,000/mo", time: "Min. 3 months", blurb: "A senior-equivalent pod inside your roadmap, without hiring or agency overhead.", includes: ["Design + engineering + growth", "Your tools, your standups", "Scale up or down monthly"] },
];

export function PackagesPreview() {
  return (
    <section id="packages" className="bg-brand-light py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-brand-orange">Investment overview</p>
        <h2 className="mt-4 text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
          The Right Engagement for Your Next Stage.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-brand-muted">
Whether you are launching something new, modernizing an existing business or strengthening your internal capabilities, our engagement models provide a structured starting point. International pricing in USD; milestone payments, NDA on request, and you own the IP and source code.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Project-Based Engagements", "Defined scope, clear deliverables and milestone-based execution for specific business challenges."],
            ["Strategic Sprints", "Focused engagements designed to validate ideas, establish direction or rapidly develop a defined solution."],
            ["Dedicated Technology Teams", "Integrated specialists supporting your product roadmap and ongoing development requirements."],
            ["Growth Partnerships", "Continuous support across digital marketing, optimization, technology and business growth."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"><h3 className="font-display text-lg font-semibold text-brand-blue">{title}</h3><p className="mt-2 text-sm text-brand-muted">{body}</p></article>
          ))}
        </div>
        <p className="mt-8 text-center"><Link href="/pricing" className="rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-brand-blue hover:text-white">Explore Packages &amp; Investment Options</Link></p>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article key={pkg.id} id={pkg.id} className="flex flex-col rounded-2xl bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-brand-blue">{pkg.name}</h3>
              <p className="mt-3 font-display text-2xl font-semibold text-brand-orange">{pkg.price}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-brand-muted">{pkg.time}</p>
              <p className="mt-4 text-sm text-brand-muted">{pkg.blurb}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-brand-blue">
                {pkg.includes.map((item) => <li key={item}>✓ {item}</li>)}
              </ul>
              <Link href={`/contact?engagement=${pkg.id}`} className="mt-6 rounded-md bg-brand-orange px-5 py-3 text-center font-medium text-white transition-colors hover:bg-brand-navy">
                Book a Strategy Call
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-brand-muted">
          Based in Nigeria, Ghana, South Africa or Rwanda? <Link href="/contact" className="text-brand-blue underline underline-offset-4">Talk to us</Link> — African engagements are scoped locally.
        </p>
      </div>
    </section>
  );
}
