"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { BLUR_DATA_URL } from "@/lib/utils";
import type { BlogPost } from "@/lib/blog";
import { fadeUp, staggerContainer } from "@/styles/animations";

interface BlogPostDetailProps {
  post: BlogPost;
}

function slugify(text: string) {
  return text.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function BlogPostDetail({ post }: BlogPostDetailProps) {
  const headings = Array.from(post.content.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)).map((m) => ({
    id: slugify(m[1]),
    text: m[1].replace(/<[^>]+>/g, ""),
  }));
  const contentWithIds = post.content.replace(/<h2([^>]*)>(.*?)<\/h2>/g, (_m, attrs, inner) =>
    attrs.includes("id=") ? `<h2${attrs}>${inner}</h2>` : `<h2${attrs} id="${slugify(inner)}" class="scroll-mt-32">${inner}</h2>`,
  );
  return (
    <article className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-blue underline-offset-4 hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="mt-6">
          <motion.span
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-widest text-brand-orange"
          >
            {post.category}
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold text-brand-blue sm:text-4xl"
          >
            {post.title}
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-3 text-sm text-brand-muted">
            By {post.author} &middot; {post.date} &middot; {post.readTime}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl"
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority
              className="object-cover"
            />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 text-base leading-relaxed text-brand-muted">
            {post.excerpt}
          </motion.p>

          {headings.length > 1 && (
            <nav aria-label="Table of contents" className="mt-8 rounded-2xl bg-brand-light p-6">
              <h2 className="font-display text-base font-semibold text-brand-blue">In this article</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-brand-blue underline-offset-4 hover:underline">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {post.content && (
            <motion.div
              variants={fadeUp}
              className="prose prose-slate mt-8 max-w-none text-base leading-relaxed text-brand-muted prose-headings:font-display prose-headings:text-brand-blue prose-a:text-brand-blue"
              dangerouslySetInnerHTML={{ __html: contentWithIds }}
            />
          )}

          {post.highlights && (
            <motion.ol variants={staggerContainer} className="mt-8 space-y-6">
              {post.highlights.map((highlight) => (
                <motion.li key={highlight.number} variants={fadeUp} className="flex gap-4">
                  <span className="font-display text-base font-semibold text-brand-orange">
                    {highlight.number}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-brand-blue">
                      {highlight.title}
                    </p>
                    <p className="mt-1 text-sm text-brand-muted">{highlight.description}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ol>
          )}

          <motion.div variants={fadeUp} className="mt-10">
            <Link
              href="/contact"
              className="inline-block rounded-md bg-brand-orange px-6 py-3 font-medium text-white transition-colors duration-200 hover:bg-brand-navy"
            >
              Talk to Our Team
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </article>
  );
}
