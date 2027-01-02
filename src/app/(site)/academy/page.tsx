import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Topnotch Tech Academy | Professional Technology Education",
  description:
    "Topnotch Tech Academy bridges the gap between learning technology and developing the competence required to contribute meaningfully within the digital economy.",
};

const PATHWAYS = [
  ["Software Engineering", "Develop foundational and practical skills across frontend engineering, backend development and modern software architecture."],
  ["Mobile Application Development", "Learn the principles and technologies behind modern mobile experiences."],
  ["Product Design", "Explore user research, product thinking, experience design, interface design and prototyping."],
  ["Artificial Intelligence & Machine Learning", "Develop an understanding of intelligent systems, machine learning foundations and practical AI applications."],
  ["Cybersecurity", "Explore foundational security concepts, defensive practices and responsible security methodologies."],
  ["Data Analytics", "Learn how to collect, analyze, interpret and communicate meaningful insights from data."],
  ["Cloud Computing & DevOps", "Explore modern infrastructure, deployment automation and cloud technology."],
  ["Product Management", "Learn how to identify customer problems, define product requirements and guide digital solutions toward meaningful objectives."],
];

const AUDIENCE = [
  "Individuals beginning a technology career.",
  "Professionals transitioning into technology.",
  "Developers seeking deeper technical competence.",
  "Entrepreneurs seeking greater technology understanding.",
  "Organizations developing their internal capabilities.",
];

export default function AcademyPage() {
  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Knowledge. Competence. Application.
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Develop the Skills to Build What the Future Requires.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">
            The technology industry rewards more than theoretical knowledge. It rewards
            professionals capable of understanding complex problems, developing intelligent
            solutions and applying their expertise effectively. Topnotch Tech Academy is designed
            to bridge the gap between learning technology and developing the competence required
            to contribute meaningfully within the digital economy.
          </p>
          <a href="#programs" className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy">
            Explore Learning Programs
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Our approach to education
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-brand-blue">
            Learn Beyond the Tools.
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-brand-muted">
            Knowing how to use a programming language, design application or AI tool does not
            automatically make someone a competent technology professional. Professional competence
            requires foundational understanding, problem-solving ability, practical execution and
            continuous intellectual development. Our educational approach emphasizes both
            knowledge and its meaningful application.
          </p>

          <h2 className="mt-16 font-display text-3xl font-semibold text-brand-blue">
            Find Your Path Into Technology.
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PATHWAYS.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-gray-100 bg-brand-light p-6">
                <h3 className="font-display text-lg font-semibold text-brand-blue">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{text}</p>
              </div>
            ))}
          </div>

          <div id="programs" className="mt-16 rounded-2xl border border-dashed border-gray-300 p-8 text-center">
            <h2 className="font-display text-2xl font-semibold text-brand-blue">
              Available programs
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-brand-muted">
              No Academy programs are open for enrollment right now. Program schedules and verified
              course information will be published here as soon as they are available. Tell us
              which pathway interests you and we will let you know when enrollment opens.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy">
                Register Your Interest
              </Link>
              <Link href="/e-learning" className="inline-block rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-brand-light">
                Existing E-Learning Platform
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-brand-blue">
                Who should learn with us?
              </h2>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-muted">
                {AUDIENCE.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
                Corporate learning
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-brand-blue">
                Strengthen the Capabilities Within Your Organization.
              </h2>
              <p className="mt-4 leading-relaxed text-brand-muted">
                We help organizations explore professional technology learning pathways aligned
                with their business requirements and workforce development objectives.
              </p>
              <Link href="/contact" className="mt-6 inline-block rounded-md border border-brand-blue px-6 py-3 font-medium text-brand-blue transition-colors hover:bg-brand-light">
                Discuss Corporate Training
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Your Next Professional Advantage Begins With What You Learn Today.
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            Develop the knowledge, practical capabilities and professional mindset required to
            participate meaningfully in the technology-driven economy.
          </p>
          <a href="#programs" className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy">
            Explore Available Programs
          </a>
        </div>
      </section>
    </main>
  );
}
