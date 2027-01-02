import { BlogHero } from "@/components/blog/BlogHero";
import { TopicCategories } from "@/components/blog/TopicCategories";
import { FeaturedArticle } from "@/components/blog/FeaturedArticle";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BlogNewsletterBanner } from "@/components/blog/BlogNewsletterBanner";
import { getBlogPosts } from "@/lib/blog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technology, Product Development & Business Growth Blog | Topnotch Tech",
  description:
    "Practical perspectives on software engineering, artificial intelligence, cybersecurity, product development, branding and digital business growth.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const featuredPost = posts.find((post) => post.featured);
  const latestArticles = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <main>
      <BlogHero />
      <TopicCategories />
      {featuredPost && <FeaturedArticle post={featuredPost} />}

      <section id="latest-articles" className="bg-brand-light py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-[2fr_1fr] lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-brand-blue sm:text-3xl">
              Perspectives Worth Exploring
            </h2>
            {latestArticles.length === 0 ? (
              <p className="mt-8 text-sm text-brand-muted">
                No articles published yet — check back soon.
              </p>
            ) : (
              <div className="mt-8 space-y-6">
                {latestArticles.map((post) => (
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

          <BlogSidebar />
        </div>
      </section>

      <p className="bg-brand-light pb-16 text-center text-sm text-brand-muted">
        Discover our latest thinking on the opportunities, challenges and decisions shaping
        modern businesses.
      </p>
      <BlogNewsletterBanner />
      <section className="bg-brand-navy py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Knowledge Is Valuable. Execution Creates Results.
          </h2>
          <p className="mt-5 leading-relaxed text-gray-300">
            If something you have read has revealed an opportunity or challenge within your
            business, let&apos;s explore how to turn that understanding into an actionable
            strategy.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors hover:bg-brand-navy"
          >
            Discuss Your Business Challenge
          </Link>
        </div>
      </section>
    </main>
  );
}
