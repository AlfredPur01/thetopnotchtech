const POINTS = [
  { title: "See progress every week", body: "Live demos and written updates. You never wait a month to discover we built the wrong thing." },
  { title: "Fixed scope, fixed price", body: "A written proposal before work starts, paid in milestones tied to deliverables — not open-ended hourly billing." },
  { title: "You own everything", body: "IP, source code, design files, ad accounts and data transfer to you. NDA available before we discuss details." },
  { title: "Hours that overlap yours", body: "Nigeria (WAT) means a full working day with the UK and Netherlands, US-East mornings, and async updates for Canada and Australia." },
  { title: "One team, no handoffs", body: "Brand, product and growth under one roof, so your website, product and campaigns actually match." },
  { title: "Start small, prove it", body: "Begin with a sprint or audit. If we are not the right fit, you keep the work and walk away cleanly." },
];

export function InternationalProof() {
  return (
    <section id="why-international" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-brand-orange">Hiring across borders, without the risk</p>
        <h2 className="mt-4 text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
          Built for founders who can’t afford a $150/hr agency — or a cheap mistake
        </h2>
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
