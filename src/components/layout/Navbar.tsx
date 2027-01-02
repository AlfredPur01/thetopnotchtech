"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeIn } from "@/styles/animations";

interface NavGroup {
  label: string;
  links: { href: string; label: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: "Solutions",
    links: [
      { href: "/services/software-development", label: "Software & Product Engineering" },
      { href: "/services/web-development", label: "Website Development" },
      { href: "/services/mobile-app-development", label: "Mobile Applications" },
      { href: "/services/product-design", label: "Product Design" },
      { href: "/services/branding", label: "Brand Strategy" },
      { href: "/services/digital-marketing", label: "Digital Marketing & Growth" },
      { href: "/services/ai-automation", label: "AI & Automation" },
      { href: "/services/cybersecurity", label: "Cybersecurity" },
      { href: "/services/data-analytics", label: "Data & Analytics" },
      { href: "/services/cloud-devops", label: "Cloud & DevOps" },
      { href: "/services/technology-consulting", label: "Technology Consulting" },
    ],
  },
  {
    label: "Industries",
    links: [
      { href: "/industries/saas", label: "SaaS" },
      { href: "/industries/fintech", label: "Fintech" },
      { href: "/industries/healthcare", label: "Healthcare" },
      { href: "/industries/logistics", label: "Logistics" },
      { href: "/industries/education", label: "Education" },
      { href: "/industries/ecommerce", label: "E-commerce" },
      { href: "/industries/real-estate", label: "Real Estate" },
      { href: "/industries/professional-services", label: "Professional Services" },
      { href: "/industries/creators", label: "Creators" },
      { href: "/industries/enterprise", label: "Enterprise" },
    ],
  },
  {
    label: "Our Work",
    links: [
      { href: "/portfolio", label: "Portfolio" },
      { href: "/case-studies", label: "Case Studies" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/about#team", label: "Leadership" },
      { href: "/careers", label: "Careers" },
    ],
  },
  {
    label: "Resources",
    links: [
      { href: "/insights", label: "Insights" },
      { href: "/blog", label: "Blog" },
      { href: "/tools", label: "Free Tools" },
      { href: "/academy", label: "Academy" },
    ],
  },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLUListElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 24));

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenGroup(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenGroup(null);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const open = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenGroup(label);
  };
  const closeDelayed = () => {
    closeTimer.current = setTimeout(() => setOpenGroup(null), 140);
  };

  const groupActive = (group: NavGroup) =>
    group.links.some((l) => {
      const path = l.href.split("#")[0];
      return path !== "/services" && (pathname === path || pathname.startsWith(`${path}/`));
    }) || (group.label === "Solutions" && pathname.startsWith("/services"));

  const linkClass = (active: boolean) =>
    cn(
      "flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors duration-200 hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm",
      active && "text-brand-orange underline underline-offset-8",
    );

  return (
    <>
      <motion.header
        initial={false}
        animate={isScrolled || openGroup ? "scrolled" : "top"}
        variants={{
          top: { backgroundColor: "rgba(255,255,255,0.96)", boxShadow: "0 1px 0 rgba(10,22,40,0.06)" },
          scrolled: {
            backgroundColor: "rgba(255,255,255,1)",
            boxShadow: "0 4px 16px rgba(10,22,40,0.08)",
          },
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8"
        >
          <Link href="/" aria-label="Topnotch Tech Innovations home" className="relative z-10 shrink-0">
            <Image src="/logo/logo.svg" alt="Topnotch Tech Innovations logo" width={160} height={40} priority className="h-9 w-auto" />
          </Link>

          <ul ref={navRef} className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {NAV_GROUPS.map((group) => (
              <li
                key={group.label}
                className="relative"
                onMouseEnter={() => open(group.label)}
                onMouseLeave={closeDelayed}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={openGroup === group.label}
                  onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                  onFocus={() => open(group.label)}
                  className={linkClass(groupActive(group))}
                >
                  {group.label}
                  <ChevronDown size={15} aria-hidden className={cn("transition-transform duration-200", openGroup === group.label && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {openGroup === group.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={() => open(group.label)}
                      onMouseLeave={closeDelayed}
                      className="absolute left-1/2 top-[calc(100%+14px)] w-72 -translate-x-1/2 overflow-hidden rounded-2xl border border-gray-100 bg-white py-2 shadow-2xl"
                    >
                      {group.links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setOpenGroup(null)}
                          className="block px-5 py-2.5 text-sm font-medium text-brand-blue transition-colors hover:bg-gray-50 hover:text-brand-orange"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
            <li>
              <Link href="/pricing" className={linkClass(pathname === "/pricing")}>
                Pricing
              </Link>
            </li>
          </ul>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="rounded-md bg-brand-orange px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-brand-navy"
            >
              Book a Strategy Call
            </Link>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((openState) => !openState)}
            className="relative z-10 inline-flex items-center justify-center rounded-md p-2 text-brand-blue lg:hidden"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={fadeIn}
            className="fixed inset-0 z-40 overflow-y-auto bg-white px-6 pb-10 pt-24 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV_GROUPS.map((group) => (
                <li key={group.label} className="border-b border-gray-50">
                  <button
                    type="button"
                    aria-expanded={mobileGroup === group.label}
                    onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                    className="flex w-full items-center justify-between py-3.5 text-left text-lg font-medium text-brand-blue"
                  >
                    {group.label}
                    <ChevronDown size={20} aria-hidden className={cn("text-gray-400 transition-transform duration-200", mobileGroup === group.label && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileGroup === group.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pb-3"
                      >
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block py-2.5 pl-2 text-[15px] font-medium text-brand-navy"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
              <li className="border-b border-gray-50">
                <Link
                  href="/pricing"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-3.5 text-lg font-medium text-brand-blue"
                >
                  Pricing
                </Link>
              </li>
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block rounded-md bg-brand-orange px-6 py-3 text-center font-medium text-white transition-colors duration-200 hover:bg-brand-navy"
              >
                Book a Strategy Call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
