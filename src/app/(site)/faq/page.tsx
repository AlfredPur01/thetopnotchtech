import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Topnotch Tech Innovations",
  description:
    "Answers on working with Topnotch Tech: clients, international delivery, project investment, timelines, ownership, security, support and getting started.",
};

const FAQS: [string, string][] = [
  [
    "What type of businesses do you work with?",
    "We work with startups, growing businesses, established organizations, technology companies, creators and institutions seeking professional solutions across software engineering, strategy, design and digital transformation."
  ],
  [
    "Do you work with international clients?",
    "Yes. Topnotch Tech is based in Nigeria with a global outlook. We collaborate with clients across African and international markets through structured communication and remote delivery processes."
  ],
  [
    "How much does a project cost?",
    "Project investment depends on scope, complexity, technical requirements, delivery timelines and the appropriate engagement model. Our pricing page provides indicative starting ranges, while complex engagements receive customized proposals."
  ],
  [
    "How long does development take?",
    "Delivery timelines vary according to project requirements. Focused engagements may take several weeks, while complex systems may require several months or phased implementation. Expected timelines are established during project scoping."
  ],
  [
    "Can you help if I have an idea but don't have technical requirements?",
    "Yes. We can begin with a discovery engagement to clarify the business problem, evaluate technical considerations and establish an appropriate product roadmap."
  ],
  [
    "Can you improve or modernize an existing product?",
    "Yes. We can assess existing websites, applications and software systems to identify usability, architecture, performance and operational improvement opportunities."
  ],
  [
    "Can we hire dedicated developers or product specialists?",
    "Our dedicated team engagement model supports businesses requiring additional technology and product capabilities. The team composition and level of allocation are established according to your requirements."
  ],
  [
    "How do you communicate during projects?",
    "We establish agreed communication channels and progress reporting arrangements at the beginning of an engagement. Our delivery approach includes regular updates and project demonstrations where relevant."
  ],
  [
    "Who owns the software and design assets?",
    "Ownership of agreed project deliverables, source code and design assets is established in the engagement agreement. Third-party software and licensed components remain subject to their applicable licensing terms."
  ],
  [
    "Do you sign confidentiality agreements?",
    "Confidentiality arrangements and NDAs can be established where appropriate before confidential business or technical information is exchanged."
  ],
  [
    "What happens if project requirements change?",
    "Changes to an agreed scope are evaluated for their effect on project deliverables, investment and timelines. Material changes are communicated and agreed before implementation."
  ],
  [
    "How do you approach security?",
    "We consider relevant security requirements throughout the planning, architecture, development and deployment processes. Specialized security requirements are defined according to the nature of the project."
  ],
  [
    "Do you provide support after launch?",
    "Post-launch support and maintenance can be established according to the relevant engagement package or ongoing support agreement."
  ],
  [
    "Do you guarantee revenue growth or business success?",
    "We design solutions around defined business objectives and agreed success metrics. However, commercial performance also depends on factors such as market conditions, customer behaviour, business operations and execution beyond the technology itself. Our approach emphasizes transparency, measurable objectives and continuous improvement rather than unrealistic guarantees."
  ],
  [
    "How do payments work?",
    "Payment arrangements are established within the project proposal and engagement agreement. Project-based engagements may use milestone-based payments, while ongoing partnerships may use recurring monthly arrangements."
  ],
  [
    "How do we get started?",
    "Submit a project assessment request or schedule an initial consultation. We will review your requirements and determine the most appropriate next step."
  ]
];

export default function FaqPage() {
  return (
    <main className="bg-white">
      <section className="mx-auto max-w-3xl px-4 pb-20 pt-32 md:pt-40">
        <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">FAQ</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-brand-blue">
          Frequently Asked Questions
        </h1>
        <div className="mt-10 divide-y divide-gray-100">
          {FAQS.map(([question, answer]) => (
            <section key={question} className="py-6">
              <h2 className="font-display text-lg font-semibold text-brand-blue">{question}</h2>
              <p className="mt-2 leading-relaxed text-brand-muted">{answer}</p>
            </section>
          ))}
        </div>
        <Link
          href="/contact"
          className="mt-10 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
        >
          Discuss Your Project
        </Link>
      </section>
    </main>
  );
}
