import type { Metadata } from "next";
import { COUNTRY_PAGES } from "@/data/landing-pages";
import { CountryPageView } from "@/components/landing/CountryPageView";

const page = COUNTRY_PAGES.find((p) => p.slug === "nl")!;

// Route architecture prepared; kept out of search indexing until genuinely
// localized content (market proof, local FAQs, currency detail) is verified.
export const metadata: Metadata = {
  title: `Technology Partner for ${page.name} Businesses | Topnotch Tech Innovations`,
  description: page.intro,
  robots: { index: false, follow: true },
};

export default function Page() {
  return <CountryPageView page={page} />;
}
