// Structured data built only from verified company details supplied by
// Topnotch Tech Innovations Limited. No ratings, reviews, offices or
// social profiles are claimed beyond what is verified on the site.
export const SITE_URL = "https://www.thetopnotchtech.com";

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Topnotch Tech Innovations Limited",
  alternateName: "Topnotch Tech",
  url: SITE_URL,
  logo: `${SITE_URL}/logo/logo.png`,
  slogan: "Engineering Growth. Building What Matters.",
  description:
    "An integrated technology, product engineering, creative strategy and business transformation company helping ambitious businesses solve complex challenges, unlock opportunities and build scalable digital capabilities.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Osogbo",
    addressRegion: "Osun State",
    addressCountry: "NG",
  },
  founder: [
    { "@type": "Person", name: "Ejidokun Oluwaseun Moses", jobTitle: "Co-Founder & CEO" },
    { "@type": "Person", name: "Alfred Ayilara Pur", jobTitle: "Co-Founder & COO" },
  ],
  employee: [
    { "@type": "Person", name: "Okino Chukwuemeka Patrick", jobTitle: "CTO" },
    { "@type": "Person", name: "Bakare Oluwaseun Victoria", jobTitle: "CCO" },
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Topnotch Tech Innovations Limited",
  url: SITE_URL,
  publisher: { "@type": "Organization", name: "Topnotch Tech Innovations Limited" },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function serviceJsonLd(service: { slug: string; name: string; headline: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.headline,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: { "@type": "Organization", name: "Topnotch Tech Innovations Limited", url: SITE_URL },
    areaServed: ["US", "GB", "CA", "AU", "NL", "NG", "GH", "ZA", "RW"],
  };
}

export function blogPostingJsonLd(post: {
  slug: string; title: string; excerpt: string; author: string; date: string; image: string; category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
    ...(post.date ? { datePublished: post.date } : {}),
    ...(post.image ? { image: post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}` } : {}),
    articleSection: post.category || undefined,
    author: { "@type": "Organization", name: post.author || "Topnotch Tech Innovations Limited" },
    publisher: {
      "@type": "Organization",
      name: "Topnotch Tech Innovations Limited",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo/logo.png` },
    },
  };
}
