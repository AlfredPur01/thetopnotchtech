import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { getBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Technology Intelligence, Research & Business Resources | Topnotch Tech",
  description:
    "Strategic insights, industry perspectives, technology frameworks and practical resources designed to support informed business decisions.",
};

const SECTIONS = [
  {
    eyebrow: "Technology intelligence",
    heading: "Understand What's Changing.",
    text: "Explore perspectives on emerging technologies, artificial intelligence, cybersecurity, digital infrastructure and the developments shaping how businesses operate.",
  },
  {
    eyebrow: "Business transformation",
    heading: "Understand What Needs to Change.",
    text: "Discover frameworks and analysis for identifying operational inefficiencies, technology constraints and opportunities for digital transformation.",
  },
  {
    eyebrow: "Product intelligence",
    heading: "Build the Right Product, the Right Way.",
    text: "Explore guidance on product validation, software investment, customer experience and the decisions that influence product success.",
  },
];

export default async function InsightsPage() {
  const posts = (await getBlogPosts()).slice(0, 6);

  return (
    <main className="bg-white">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand-orange">
            Intelligence for Forward-Thinking Businesses
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-brand-blue sm:text-5xl">
            Better Information. Better Decisions. Better Outcomes.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600">
            In a rapidly evolving technology landscape, the ability to understand emerging
            opportunities and risks can become a meaningful competitive advantage. Explore
            strategic insights, industry perspectives, technology frameworks and practical
            resources designed to support informed business decisions.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SECTIONS.map((section) => (
              <div key={section.heading} className="rounded-2xl border border-gray-100 bg-brand-light p-6">
                <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
                  {section.eyebrow}
                </p>
                <h2 className="mt-3 font-display text-xl font-semibold text-brand-blue">
                  {section.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">{section.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-gray-100 p-8">
            <p className="text-xs font-medium uppercase tracking-widest text-brand-orange">
              Guides and downloadable resources
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold text-brand-blue">
              Practical Knowledge You Can Apply.
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-brand-muted">
              Access actionable guides, checklists, frameworks and assessment resources to help
              you evaluate opportunities and make more informed technology investments.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/blog" className="rounded-md bg-brand-orange px-5 py-2.5 font-medium text-white transition-colors hover:bg-orange-600">
                Explore Our Resources
              </Link>
              <Link href="/tools" className="rounded-md border border-brand-blue px-5 py-2.5 font-medium text-brand-blue transition-colors hover:bg-brand-light">
                Free Business Tools
              </Link>
              <Link href="/case-studies" className="rounded-md border border-brand-blue px-5 py-2.5 font-medium text-brand-blue transition-colors hover:bg-brand-light">
                Case Studies
              </Link>
            </div>
          </div>

          <h2 className="mt-16 font-display text-2xl font-semibold text-brand-blue sm:text-3xl">
            Latest insights
          </h2>
          {posts.length === 0 ? (
            <p className="mt-8 text-sm text-brand-muted">No articles published yet — check back soon.</p>
          ) : (
            <div className="mt-8 space-y-6">
              {posts.map((post) => (
                <ArticleCard
                  key={post.slug}
                  slug={post.slug}
                  image={post.image}
                  category={post.category}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  readTime={post.readTime}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Turn Strategic Insight Into Practical Execution.
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            Understanding the opportunity is the beginning. Building the right solution is what
            creates progress.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600"
          >
            Book a Strategy Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
