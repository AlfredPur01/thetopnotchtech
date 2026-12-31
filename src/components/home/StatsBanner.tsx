const STATS = [
  { value: "150+", label: "Projects delivered (company record)" },
  { value: "10+", label: "Industries served" },
  { value: "5+", label: "Years building for startups & SMEs" },
  { value: "3-in-1", label: "Brand, product & growth in one team" },
  { value: "Weekly", label: "Demos & written progress updates" },
];
export function StatsBanner() {
  return (
    <section id="stats" className="bg-brand-blue py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-3 lg:grid-cols-5">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-3xl font-semibold sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm opacity-80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
