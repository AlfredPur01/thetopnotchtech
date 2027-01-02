import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thetopnotchtech.com"),
  title: {
    default: "Topnotch Tech Innovations | Engineering Growth. Building What Matters.",
    template: "%s",
  },
  description:
    "An integrated technology, product engineering, creative strategy and business transformation company helping ambitious businesses solve complex challenges, unlock opportunities and build scalable digital capabilities.",
  openGraph: {
    type: "website",
    siteName: "Topnotch Tech Innovations Limited",
    title: "Topnotch Tech Innovations | Engineering Growth. Building What Matters.",
    description:
      "The Architecture of Digital Advantage: software engineering, AI, cybersecurity, product design, branding and digital growth for ambitious businesses.",
  },
  twitter: { card: "summary_large_image" },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
