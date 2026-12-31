import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { getBlogPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights | Topnotch Tech Innovations",
  description:
    "Practical insights on engineering, AI automation, product, branding and growth for founders in the US, UK, Canada, Australia, the Netherlands and across Africa.",
};

export default async function InsightsPage() {
  const posts = (await getBlogPosts()).slice(0, 6);

  return (
    <main className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-widest text-brand-orange">Insights</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-brand-blue sm:text-5xl">
          Thinking that helps you build, launch and grow
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600">
          Practical notes from our work across software, AI automation, branding and growth —
          written for founders and teams who need decisions, not buzzwords.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { href: "/case-studies", label: "Case Studies", text: "How we approach real problems, industry by industry." },
            { href: "/blog", label: "Blog", text: "Long-form guides on MVP sprints, pricing, hiring and growth." },
            { href: "/pricing", label: "Pricing & Packages", text: "Transparent fixed-scope packages in USD." },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-2xl border border-gray-100 p-6 transition-shadow hover:shadow-lg"
            >
              <span className="text-base font-bold text-brand-navy">{card.label} →</span>
              <span className="mt-2 block text-sm leading-relaxed text-gray-500">{card.text}</span>
            </Link>
          ))}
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
    </main>
  );
}
