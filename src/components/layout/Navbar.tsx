"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { BookOpen, Briefcase, ChevronDown, Lightbulb, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { fadeIn } from "@/styles/animations";

/* Desktop arrangement inspired by the Norc Technology navbar:
   logo left, centred link row with a grouped mega-dropdown,
   CTA buttons right. Case Studies / Insights / Blog live
   under one "Resources" dropdown; Careers is a top-level link. */

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
];

const NAV_LINKS_AFTER = [
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

const RESOURCE_LINKS = [
  {
    href: "/case-studies",
    label: "Case Studies",
    tag: "PROOF",
    description: "How we approach real product, brand and growth problems, industry by industry.",
    icon: Briefcase,
  },
  {
    href: "/insights",
    label: "Insights",
    tag: "THINKING",
    description: "Practical thinking on engineering, AI, product and entering new markets.",
    icon: Lightbulb,
  },
  {
    href: "/blog",
    label: "Blog",
    tag: "GUIDES",
    description: "Long-form guides for founders: MVP sprints, pricing, hiring and growth systems.",
    icon: BookOpen,
  },
];

const RESOURCE_PATHS = RESOURCE_LINKS.map((l) => l.href);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setResourcesOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const openResources = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setResourcesOpen(true);
  };
  const closeResourcesDelayed = () => {
    closeTimer.current = setTimeout(() => setResourcesOpen(false), 140);
  };

  const resourcesActive = RESOURCE_PATHS.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  const linkClass = (href: string) =>
    cn(
      "text-sm font-medium text-brand-blue transition-colors duration-200 hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm",
      (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))) &&
        "text-brand-orange underline underline-offset-8"
    );

  return (
    <>
      <motion.header
        initial={false}
        animate={isScrolled || resourcesOpen ? "scrolled" : "top"}
        variants={{
          top: { backgroundColor: "rgba(255,255,255,0)", boxShadow: "0 0 0 rgba(0,0,0,0)" },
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
            <Image
              src="/logo/logo.svg"
              alt="Topnotch Tech Innovations logo"
              width={160}
              height={40}
              priority
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Resources dropdown: Case Studies / Insights / Blog */}
            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openResources}
              onMouseLeave={closeResourcesDelayed}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={resourcesOpen}
                onClick={() => setResourcesOpen((o) => !o)}
                onFocus={openResources}
                className={cn(
                  "flex items-center gap-1 text-sm font-medium text-brand-blue transition-colors duration-200 hover:text-brand-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm",
                  resourcesActive && "text-brand-orange underline underline-offset-8"
                )}
              >
                Resources
                <ChevronDown
                  size={15}
                  aria-hidden
                  className={cn("transition-transform duration-200", resourcesOpen && "rotate-180")}
                />
              </button>

              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={openResources}
                    onMouseLeave={closeResourcesDelayed}
                    className="absolute left-1/2 top-[calc(100%+14px)] w-[720px] max-w-[90vw] -translate-x-1/2 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl"
                  >
                    <div className="flex items-center justify-between border-b border-gray-50 px-6 py-3">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
                        Learn &amp; proof
                      </span>
                      <Link
                        href="/insights"
                        onClick={() => setResourcesOpen(false)}
                        className="text-[12px] font-semibold text-brand-orange hover:underline"
                      >
                        View all resources →
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 divide-x divide-gray-100">
                      {RESOURCE_LINKS.map(({ href, label, tag, description, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => setResourcesOpen(false)}
                          className="group p-6 transition-colors hover:bg-gray-50/70 focus-visible:outline-none focus-visible:bg-gray-50"
                        >
                          <span className="mb-4 inline-block rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                            {tag}
                          </span>
                          <div className="mb-2 flex items-start gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
                              <Icon size={18} aria-hidden />
                            </span>
                            <span className="mt-1 text-[13px] font-bold leading-snug text-brand-navy group-hover:text-brand-orange">
                              {label}
                            </span>
                          </div>
                          <p className="pl-12 text-[12px] leading-relaxed text-gray-500">{description}</p>
                        </Link>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-orange-100 bg-orange-50/60 px-6 py-3">
                      <p className="text-[12px] text-gray-600">Want this thinking applied to your product?</p>
                      <Link
                        href="/contact"
                        onClick={() => setResourcesOpen(false)}
                        className="rounded-lg bg-brand-orange px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-orange-600"
                      >
                        Book a Call →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {NAV_LINKS_AFTER.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className="rounded-md bg-brand-orange px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-orange-600"
            >
              Book a Call
            </Link>
            <Link
              href="/e-learning"
              className="rounded-md bg-brand-navy px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-brand-blue"
            >
              E-Learning
            </Link>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="relative z-10 inline-flex items-center justify-center rounded-md p-2 text-brand-blue lg:hidden"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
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
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="border-b border-gray-50">
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn("block py-3.5 text-lg font-medium text-brand-blue", pathname === link.href && "text-brand-orange")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

              {/* Resources accordion */}
              <li className="border-b border-gray-50">
                <button
                  type="button"
                  aria-expanded={mobileResourcesOpen}
                  onClick={() => setMobileResourcesOpen((o) => !o)}
                  className="flex w-full items-center justify-between py-3.5 text-left text-lg font-medium text-brand-blue"
                >
                  Resources
                  <ChevronDown
                    size={20}
                    aria-hidden
                    className={cn("text-gray-400 transition-transform duration-200", mobileResourcesOpen && "rotate-180")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileResourcesOpen && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pb-3"
                    >
                      {RESOURCE_LINKS.map(({ href, label, description }) => (
                        <li key={href}>
                          <Link
                            href={href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-start gap-2.5 py-2.5 pl-2"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                            <span>
                              <span className={cn("block text-[15px] font-semibold text-brand-navy", pathname.startsWith(href) && "text-brand-orange")}>
                                {label}
                              </span>
                              <span className="block text-[13px] text-gray-500">{description}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>

              {NAV_LINKS_AFTER.map((link) => (
                <li key={link.href} className="border-b border-gray-50">
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn("block py-3.5 text-lg font-medium text-brand-blue", pathname === link.href && "text-brand-orange")}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md bg-brand-orange px-6 py-3 text-center font-medium text-white transition-colors duration-200 hover:bg-orange-600"
              >
                Book a Call
              </Link>
              <Link
                href="/e-learning"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md bg-brand-navy px-6 py-3 text-center font-medium text-white transition-colors duration-200 hover:bg-brand-blue"
              >
                E-Learning
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
