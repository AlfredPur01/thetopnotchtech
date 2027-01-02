# Topnotch Tech — Website Redesign Implementation Progress

Governing brief: Alfred's master brief, 2027-01-02 17:36 WAT (sections 1–39),
with approved copy pages 01–15 supplied earlier the same day.

## Brand audit (Phase 1)

- Official logo (`public/logo/logo.svg`, `logo.png`): deep blue **#0F33A5**
  (dominant) with bright blue **#0070FD** accent. No orange in the logo.
- Existing Tailwind theme: navy `#0A1628`, blue `#1B3F8B`, orange `#F4622A`,
  light `#F5F7FA`, muted `#6B7280`. Typography: Plus Jakarta Sans (display),
  Inter (body) via `next/font`.
- **Discrepancy:** theme blue `#1B3F8B` differs from logo blue `#0F33A5`;
  orange accent is established across the site but absent from the logo.
  Resolution per brief §4 (prioritize authentic logo): brand primary is now
  logo blue `#0F33A5`; bright blue `#0070FD` added as supporting colour;
  orange retained as the established accent, darkened to `#C2410C` because
  white text on `#F4622A` measures 3.17:1 (fails WCAG AA for normal text),
  while `#C2410C` measures 5.18:1 both ways. Logo blue on white: 10.31:1.
  Muted `#6B7280` on white: 4.83:1. Navy `#0A1628` with white: 18.13:1.
- Semantic tokens live in `src/app/globals.css` (`--brand-*`, `--surface-*`,
  `--text-*`, `--border`, `--state-*`) and map to Tailwind `brand.*` colours
  in `tailwind.config.ts`. No unrelated palette, neon or random gradients.

## Architecture

Next.js 14 App Router, TypeScript, Tailwind 3, framer-motion. Public pages
use bundled-content fallbacks; the Railway backend
(`topnotch-tech-backend-production.up.railway.app`) is unreachable, so form
submissions to `/api/contact`, `/api/careers`, `/api/newsletter` currently
return an honest error state (never a false success) until a working
backend/CRM + scheduling + upload storage are connected. CV upload field is
present with an explicit note that file storage is not yet connected.

## Progress

- [x] Careers roles directory (32 roles, talent-bench framing) — live.
- [x] 33 job detail pages `/careers/[slug]`, recruitment process 01–05,
      talent network, equal opportunity, final CTA, full application form.
- [x] Blog / Insights / FAQ / Contact copy (pages 08, 09, 12, 13),
      project assessment form, newsletter route.
- [x] Navigation + footer (page 14); placeholder social links removed
      (no verified social profiles on file).
- [x] Academy `/academy` (honest empty state, links existing `/e-learning`), Free Tools `/tools` (7 working calculators/assessments, labelled estimates).
- [x] Brand tokens + homepage hero/outcomes (master brief); unverified testimonials removed from homepage pending verification.
- [x] 11 service pages (13-part structure), pricing preselect, about/portfolio/case-study headlines.
- [x] Careers additions (37 roles total), `/careers/apply`, `/careers/talent-network`, search/filters.
- [x] Competitive acquisition pages (9), industries (10 + index), country pages (9, noindex until genuinely localized), `/book-a-call`.
- [x] SEO foundations: sitemap, robots, metadataBase/OG defaults. Structured data pending verified organization details.
- [x] Security headers, in-memory rate limiting, honeypot field support. Shared-store limiting + upload storage pending backend.
- [~] Testing: typecheck, lint, production build pass; live route checks on
      thetopnotchtech.vercel.app. Screenshots/responsive device checks and
      Lighthouse still to run with browser tooling.

## Blockers / verification needed from Alfred

- Working backend/CRM for form submissions + CV upload storage + calendar
  scheduling link (consultation requests are not confirmed bookings).
- Verified client logos, testimonials, metrics, case-study outcomes.
- Verified social profile URLs; verified company email ownership.
- Recruitment conditions per role (location, arrangement, compensation,
  deadlines) — roles remain labelled talent-pool openings until confirmed.
- Academy program availability/schedules/prices (none verified: empty state).
- Custom domain `www.thetopnotchtech.com` is attached to a separate Vercel
  project; updates deploy to `thetopnotchtech.vercel.app` until the domain
  is moved or that project redeploys main.
