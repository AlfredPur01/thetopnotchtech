import Image from "next/image";
import Link from "next/link";

const FOOTER_COLUMNS = [
  {
    heading: "Solutions",
    links: [
      { label: "Software Engineering", href: "/services/software-development" },
      { label: "Website Development", href: "/services/web-development" },
      { label: "Mobile Applications", href: "/services/mobile-app-development" },
      { label: "Product Design", href: "/services/product-design" },
      { label: "Brand Strategy", href: "/services/branding" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Artificial Intelligence", href: "/services/ai-automation" },
      { label: "Cybersecurity", href: "/services/cybersecurity" },
      { label: "Data & Analytics", href: "/services/data-analytics" },
      { label: "Cloud Engineering", href: "/services/cloud-devops" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Leadership", href: "/about#team" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Careers", href: "/careers" },
      { label: "Partnerships", href: "/contact" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Technology Insights", href: "/insights" },
      { label: "Blog", href: "/blog" },
      { label: "Free Business Tools", href: "/tools" },
      { label: "Topnotch Tech Academy", href: "/academy" },
      { label: "Frequently Asked Questions", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Image
              src="/logo/logo-white.svg"
              alt="Topnotch Tech Innovations logo"
              width={160}
              height={40}
              className="h-9 w-auto"
            />
            <p className="mt-4 font-display text-lg font-semibold">
              Engineering Growth. Building What Matters.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-300">
              We are an integrated technology, product engineering, creative strategy and digital
              growth company helping ambitious businesses solve complex challenges, create
              meaningful opportunities and build sustainable digital capabilities.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white">{column.heading}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Connect with us</h3>
          <p className="mt-3 text-sm text-gray-300">
            <a href="mailto:info@topnotchtech.com" className="hover:text-white">
              info@topnotchtech.com
            </a>
          </p>
          <p className="mt-2 text-sm text-gray-300">Osogbo, Osun State, Nigeria.</p>
          <p className="mt-1 text-sm text-gray-300">
            Working with African and international businesses.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-gray-400 sm:flex-row">
          <p>© 2027 Topnotch Tech Innovations Limited. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
