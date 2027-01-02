import Link from "next/link";

const OUTCOMES = [
  ["Launch a new digital product", "Validate, design and engineer an MVP or platform your customers can adopt.", "/services/software-development"],
  ["Generate more customers", "Websites, branding and growth systems built to convert attention into enquiries.", "/services/digital-marketing"],
  ["Modernize business operations", "Replace manual processes and legacy systems with dependable digital infrastructure.", "/modernize-your-existing-software"],
  ["Scale an engineering team", "Senior specialists integrated into your roadmap without operational complexity.", "/extend-your-engineering-team"],
  ["Strengthen digital security", "Assess, harden and monitor the systems your business depends on.", "/services/cybersecurity"],
  ["Make more intelligent business decisions", "Data, analytics and AI systems that turn information into advantage.", "/services/data-analytics"],
];

export function OutcomeDiscovery() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
          Solution discovery
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
          What Are You Looking to Achieve?
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OUTCOMES.map(([title, text, href]) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-gray-100 bg-brand-light p-6 transition-shadow hover:shadow-lg"
            >
              <h3 className="font-display text-lg font-semibold text-brand-blue group-hover:text-brand-orange">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">{text}</p>
              <span className="mt-4 inline-block text-sm font-medium text-brand-orange">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
