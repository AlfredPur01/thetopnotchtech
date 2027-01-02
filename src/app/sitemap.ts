import type { MetadataRoute } from "next";
import { SERVICE_PAGES } from "@/data/service-pages";
import { ACQUISITION_PAGES, INDUSTRY_PAGES } from "@/data/landing-pages";
import { JOBS } from "@/data/jobs";
import { getBlogPosts } from "@/lib/blog";

const BASE = "https://www.thetopnotchtech.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/services",
    "/portfolio",
    "/case-studies",
    "/pricing",
    "/about",
    "/careers",
    "/careers/apply",
    "/careers/talent-network",
    "/blog",
    "/insights",
    "/tools",
    "/academy",
    "/contact",
    "/book-a-call",
    "/faq",
    "/industries",
    "/privacy",
    "/terms",
  ];
  const posts = await getBlogPosts().catch(() => []);
  const paths = [
    ...staticPaths,
    ...SERVICE_PAGES.map((s) => `/services/${s.slug}`),
    ...ACQUISITION_PAGES.map((p) => `/${p.slug}`),
    ...INDUSTRY_PAGES.map((i) => `/industries/${i.slug}`),
    ...JOBS.map((j) => `/careers/${j.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.map((path) => ({
    url: `${BASE}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
