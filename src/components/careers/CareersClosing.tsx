import Link from "next/link";

const PROCESS = [
  ["01", "Application", "Submit your professional information, relevant experience and supporting portfolio or project links."],
  ["02", "Initial Review", "Our recruitment team reviews your application against the requirements of the position."],
  ["03", "Professional Assessment", "Depending on the role, qualified candidates may participate in a technical, product, design or practical professional assessment."],
  ["04", "Interview", "Meet relevant members of our team to discuss your experience, approach to work and the opportunity."],
  ["05", "Final Review", "Successful candidates receive further information about the specific engagement, expectations and applicable terms."],
];

export function CareersClosing() {
  return (
    <>
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-brand-orange">
            Our recruitment process
          </p>
          <h2 className="mt-4 text-center font-display text-3xl font-semibold text-brand-blue sm:text-4xl">
            We Hire for Competence, Character and Potential.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center text-brand-muted">
            Our recruitment process is designed to understand your expertise, professional
            experience, problem-solving approach and alignment with the requirements of the role.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map(([number, title, text]) => (
              <div key={number} className="rounded-2xl border border-gray-100 bg-brand-light p-6">
                <p className="font-display text-2xl font-semibold text-brand-orange">{number}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-brand-blue">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{text}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-20 max-w-3xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
              Join our talent network
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-brand-blue">
              Don&apos;t See the Right Opportunity Yet?
            </h2>
            <p className="mt-5 leading-relaxed text-brand-muted">
              Exceptional talent does not always fit neatly into an existing job description. If
              you believe your expertise could contribute to the work we are building, we would
              like to learn more about you. Submit your professional profile, area of
              specialization and supporting work for consideration when relevant opportunities
              become available.
            </p>
            <Link
              href="/careers?role=Talent%20Network#apply"
              className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
            >
              Join Our Talent Network
            </Link>
          </div>

          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gray-100 p-8 text-center">
            <h2 className="font-display text-xl font-semibold text-brand-blue">Equal opportunity</h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              We believe professional opportunities should be based on relevant competence,
              experience, potential and the requirements of the role. We welcome applications
              from qualified professionals across diverse backgrounds.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Bring Your Expertise. Build Something Meaningful.
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            The future is being shaped by people capable of thinking beyond conventional
            limitations and translating knowledge into meaningful execution. If you are ready to
            contribute to that work, explore our available opportunities.
          </p>
          <Link
            href="/careers#open-roles"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            Explore Open Positions
          </Link>
        </div>
      </section>
    </>
  );
}
