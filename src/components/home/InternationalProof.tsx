const POINTS = [
  { title: "Clearly defined engagement scope", body: "Scope, deliverables and success measures agreed before execution begins." },
  { title: "Milestone-based payment structures", body: "Payments tied to defined milestones and demonstrated progress." },
  { title: "Weekly demonstrations and written updates", body: "Regular visibility into what has been built, decided and delivered." },
  { title: "Confidentiality agreements on request", body: "Protect sensitive business, product and customer information." },
  { title: "Full ownership of agreed project assets", body: "Your agreed source code, design assets and deliverables belong to you." },
  { title: "Coordinated working hours and communication channels", body: "Working arrangements designed around your team’s needs." },
];

export function InternationalProof() {
  return (
    <section id="why-international" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-brand-orange">International engagement</p>
        <h2 className="mt-4 text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
          Global Ambition. Coordinated Execution.
        </h2>
        <div className="mx-auto mt-6 max-w-3xl space-y-3 text-center text-sm text-brand-muted"><p>Exceptional technology solutions should not be limited by geography.</p><p>Based in Nigeria and built with a global perspective, Topnotch Tech works with founders and businesses across Africa, North America, Europe and other international markets.</p><p>Our remote-first collaboration model combines transparent communication, structured delivery, clear ownership and working arrangements designed around your team’s needs.</p><p className="font-medium text-brand-blue">Work with confidence through:</p></div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {POINTS.map((point) => (
            <div key={point.title} className="rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h3 className="font-display text-lg font-semibold text-brand-blue">{point.title}</h3>
              <p className="mt-3 text-sm text-brand-muted">{point.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
