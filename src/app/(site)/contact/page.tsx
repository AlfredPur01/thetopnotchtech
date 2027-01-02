import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Book a Strategy Consultation | Topnotch Tech Innovations",
  description:
    "Tell us what you are building. Book a strategy consultation with Topnotch Tech Innovations in Osogbo, Nigeria, serving African and international businesses.",
};

const EXPECTATIONS = [
  "Your current business situation.",
  "The challenge or opportunity behind your project.",
  "Your objectives and desired outcomes.",
  "Relevant technology and strategic considerations.",
  "Your preferred timeline and investment range.",
  "An appropriate next step.",
];

const NEXT_STEPS = [
  ["01", "We review your requirements", "Our team evaluates your enquiry to understand your objectives and identify the relevant expertise."],
  ["02", "We connect for an initial consultation", "We discuss your requirements, priorities and the context behind your project."],
  ["03", "We establish the recommended approach", "Where appropriate, we develop a structured proposal outlining scope, engagement model, deliverables and investment."],
  ["04", "We begin execution", "Following approval and agreement, we establish project milestones and begin delivery."],
];

export default function ContactPage() {
  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Let&apos;s Explore What&apos;s Possible
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Your Next Business Breakthrough Begins With the Right Conversation.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">
            You may have an ambitious product idea, an existing technology challenge, an
            inefficient business process or a growth opportunity that requires strategic
            execution. Whatever stage you are at, we would like to understand what you are
            building and explore how we can help you move forward.
          </p>
          <a
            href="#contact-form"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            Book Your Strategy Call
          </a>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[3fr_2fr] lg:px-8">
          <ContactForm />
          <aside>
            <h2 className="font-display text-2xl font-semibold text-brand-blue">
              More Than a Conventional Sales Conversation.
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              Our initial consultation is designed to establish clarity around your business
              objectives and determine whether our expertise aligns with your needs. During the
              conversation, we will explore:
            </p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-brand-muted">
              {EXPECTATIONS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed text-brand-muted">
              We believe the right engagement begins with mutual understanding.
            </p>

            <div className="mt-10 rounded-2xl border border-gray-100 bg-brand-light p-6">
              <h3 className="font-display text-lg font-semibold text-brand-blue">
                Other ways to connect
              </h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-brand-blue">Project enquiries</dt>
                  <dd className="mt-1 text-brand-muted">
                    Contact our business development team at{" "}
                    <a href="mailto:info@topnotchtech.com" className="text-brand-orange hover:underline">
                      info@topnotchtech.com
                    </a>
                    .
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand-blue">Partnership opportunities</dt>
                  <dd className="mt-1 text-brand-muted">
                    Interested in collaborating with Topnotch Tech? Tell us about your organization
                    and proposed opportunity through the form or by email.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand-blue">Careers</dt>
                  <dd className="mt-1 text-brand-muted">
                    Explore available positions and submit your professional application through
                    our{" "}
                    <Link href="/careers" className="text-brand-orange hover:underline">
                      careers page
                    </Link>
                    .
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand-blue">Office</dt>
                  <dd className="mt-1 text-brand-muted">
                    Osogbo, Osun State, Nigeria. Serving African and international businesses.
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-brand-light py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-semibold text-brand-blue">
            What happens next?
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEXT_STEPS.map(([number, title, text]) => (
              <div key={number} className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="font-display text-2xl font-semibold text-brand-orange">{number}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-brand-blue">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            The Right Solution Starts With Understanding the Right Problem.
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            Let&apos;s discuss where your business is today, where you want it to go and what it
            will take to get there.
          </p>
          <a
            href="#contact-form"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            Book Your Strategy Call
          </a>
        </div>
      </section>
    </main>
  );
}
