import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { JOBS, getJob } from "@/data/jobs";

export function generateStaticParams() {
  return JOBS.map((job) => ({ slug: job.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const job = getJob(params.slug);
  if (!job) return { title: "Careers | Topnotch Tech Innovations" };
  return {
    title: `${job.title} | Careers at Topnotch Tech Innovations`,
    description: job.about[0],
  };
}

export default function JobDetailPage({ params }: { params: { slug: string } }) {
  const job = getJob(params.slug);
  if (!job) notFound();
  const related = JOBS.filter((j) => j.category === job.category && j.slug !== job.slug);
  const applyHref = `/careers?role=${encodeURIComponent(job.title)}#apply`;

  return (
    <main className="bg-white">
      <section className="bg-brand-light pb-16 pt-32 md:pt-40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/careers#open-roles" className="inline-flex items-center gap-2 text-sm font-medium text-brand-orange hover:underline">
            <ArrowLeft size={16} /> All open roles
          </Link>
          <p className="mt-8 text-xs font-medium uppercase tracking-widest text-brand-orange">
            {job.category} · {job.department}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-brand-blue sm:text-5xl">{job.title}</h1>
          {job.specialization && (
            <p className="mt-4 text-base text-brand-muted">{job.specialization}</p>
          )}
          <div className="mt-8 rounded-2xl border border-brand-orange/30 bg-white p-5 text-sm text-brand-muted">
            <p>
              <strong className="text-brand-blue">Talent-pool opening.</strong> We are recruiting
              specialists into our 500-slot bench for project-based work with brands outside
              Nigeria. Apply and interview with us; when a matching client project comes in, we
              reach out and assign you. Location, work arrangement, contract type, compensation
              and timelines are confirmed in the engagement terms for each project.
            </p>
          </div>
          <Link href={applyHref} className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600">
            {job.cta} <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-brand-blue">About the role</h2>
          {job.about.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-relaxed text-brand-muted">{paragraph}</p>
          ))}

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">Responsibilities</h2>
          <ul className="mt-5 space-y-3">
            {job.responsibilities.map((item) => (
              <li key={item} className="flex gap-3 text-brand-muted">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-2xl font-semibold text-brand-blue">Requirements</h2>
          <ul className="mt-5 space-y-3">
            {job.requirements.map((item) => (
              <li key={item} className="flex gap-3 text-brand-muted">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-orange" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {job.notes.map((note) => (
            <p key={note} className="mt-6 leading-relaxed text-brand-muted">{note}</p>
          ))}

          <p className="mt-8 text-sm text-brand-muted">
            Relevant work samples are welcome where available. Please do not disclose confidential
            code, client data or security-sensitive findings.
          </p>

          <Link href={applyHref} className="mt-10 inline-flex items-center gap-2 rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600">
            {job.cta} <ArrowRight size={16} />
          </Link>

          {related.length > 0 && (
            <div className="mt-16 border-t border-gray-100 pt-10">
              <h2 className="font-display text-xl font-semibold text-brand-blue">
                More {job.category} roles
              </h2>
              <ul className="mt-4 space-y-2">
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <Link href={`/careers/${rel.slug}`} className="text-sm font-medium text-brand-blue hover:text-brand-orange">
                      {rel.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
