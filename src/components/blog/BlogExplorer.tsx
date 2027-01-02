"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/blog/ArticleCard";
import type { BlogPost } from "@/lib/blog";

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean))).sort()],
    [posts],
  );
  const visible = posts.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || `${p.title} ${p.excerpt} ${p.category}`.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="mt-6">
        <label htmlFor="blog-search" className="block text-sm font-medium text-brand-blue">
          Search articles
        </label>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by topic, e.g. MVP, AI automation, cybersecurity"
          className="mt-2 w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-brand-navy focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
        />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
            className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === c
                ? "bg-brand-blue text-white"
                : "bg-white text-brand-blue ring-1 ring-gray-200 hover:ring-brand-blue"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-brand-muted" role="status">
        {visible.length} {visible.length === 1 ? "article" : "articles"}
        {category !== "All" ? ` in ${category}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>
      {visible.length === 0 ? (
        <p className="mt-8 text-sm text-brand-muted">
          No articles match that search yet. Try a broader term or another category.
        </p>
      ) : (
        <div className="mt-6 space-y-6">
          {visible.map((post) => (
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
  );
}
