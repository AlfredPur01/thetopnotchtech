import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Book a Strategy Call | Topnotch Tech Innovations",
  description:
    "Request a strategy consultation with Topnotch Tech Innovations. Tell us what you are building and we will confirm the next step by email.",
};

export default function BookACallPage() {
  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-12 pt-32 md:pt-40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
            Strategy consultation
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold text-brand-blue sm:text-5xl">
            Your Next Business Breakthrough Begins With the Right Conversation.
          </h1>
          <p className="mt-6 max-w-2xl leading-relaxed text-brand-muted">
            Request a strategy consultation below, or{" "}
            <Link href="/contact" className="text-brand-orange hover:underline">
              request a project assessment
            </Link>{" "}
            if you already have a defined project. This form sends a consultation request; your
            call is confirmed only when we reply by email with meeting details. We do not display
            false booking confirmations.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
