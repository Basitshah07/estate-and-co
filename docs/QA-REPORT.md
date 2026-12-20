# ESTATE & CO. — Phase F/G/H QA Report

Date: 2026-12-20. Harness: `scripts/qa.mjs` (Playwright, production build, `BASE_URL` env).
Final result: **259/259 checks passed** (exit 0), after Phase H fixes below and a full re-run.
Build, `tsc --noEmit`, and eslint all clean. Nothing published/deployed.

## Coverage
- Responsive 320/375/430/768/1024/1440px, home + property detail: zero horizontal overflow, correct nav mode (hamburger <1024, desktop nav ≥1024), hero headline in first viewport (375/1440), all images load with alt text, single H1, zero console/page errors, zero failed or ≥400 requests.
- Routes: /privacy, /terms, /icon.svg 200; all 12 `/properties/[slug]` detail routes 200 with correct H1, document title, and crore/lakh or rent price.
- Tap targets ≥44px at 375px on home + detail (only documented exception: truly inline text links inside paragraphs; none needed in practice).
- Link crawl home + detail: no dead `#`, anchors resolve, tel:/mailto: well-formed, external links https + noopener + _blank, property links only to known slugs. All 6 category Explore presets and footer category presets filter correctly; deep links `?transaction=rent|buy`, `?type=Apartment`, `?property=<slug>` preselect correctly.
- Search/filter/sort exhaustive: location case-insensitive, all 5 types, Buy (9) / Rent (3), min price, max price, price band, min>max → empty state with working reset, bedrooms 5+, combined filters, active-filter chips removed individually, clear all, browse-all 12 ↔ featured 6, all 4 sort modes verified by exact card order, filter+sort together, favourite heart aria-pressed toggle.
- Detail gallery: thumbnails, prev/next wrap both directions, counter; lightbox arrows wrap, backdrop close, Escape close, focus trap, focus return, scroll lock/restore; similar properties (3) navigate; Enquire preselects inquiry property.
- Agent modals: all 4 — bio, listings, fictional label, focus trap, Escape, focus return. FAQ: all 5 — aria-controls/labelledby, keyboard Enter/Space toggle.
- Forms: inquiry (6 empty errors, first-error focus, short name, bad email, letters/short phone, +92 and 03xx accepted, demo-only success, reset, labels), list-your-property (11 empty errors, first-error focus, non-numeric price, fractional bedrooms, negative bathrooms, zero area, short description, non-image / >5MB / >8-image rejection, preview remove, success states NOT published, reset), contact (3 empty errors with optional phone, bad email/phone, success with phone omitted, reset, labels).
- Opening hours mocked in Asia/Karachi, 7 cases incl. Sunday: Mon 08:00 closed→opens today 9 AM; Mon 10:00 open→closes 7 PM; Sat 18:30 open; Sat 19:30 closed→opens Sunday 11 AM; Sun 10:00 closed→opens today 11 AM; Sun 12:00 open→closes 5 PM; Sun 18:00 closed→opens Monday 9 AM. Today row correct in each.
- Contrast computed from live styles, all ≥4.5:1: placeholder 5.10, featured badge 5.30, status badge 17.93, muted-on-mist 4.67, brass eyebrow 5.30, search label 5.10, footer heading 5.80, footer text 8.08, footer bottom 5.29, footer link 9.13, card location 5.10, card price 5.30, why-choose-us text 9.13.
- Focus-visible outline on Tab; reduced-motion (auto scroll, reveals visible). Security headers verified by fetch on home + detail: CSP (default-src 'self', frame-ancestors 'none'), X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, no X-Powered-By.
- Screenshots: `docs/screenshots/phase-g-desktop.png` (1440), `phase-g-mobile.png` (375), `phase-g-320.png` (320), visually inspected — no overlap/clipping after fixes.

## Defects found and fixed (Phase H)
1. Placeholder text `text-muted/80` contrast 3.23:1 → full muted (search + form fields), now 5.10:1.
2. Muted text on mist background 4.34:1 → muted token darkened #737373 → #6e6e6e (4.67:1 on mist, 5.10:1 on white). Slight deviation from SRS hex, noted in globals.css.
3. Featured badge white on brass #B08D57 = 3.09:1 (11px text) → brass-dark background, 5.30:1 (card + detail page).
4. Tap targets <44px: logo link 32px tall → min-h-11 flex; footer "Plots" button 32px wide → min-w-11; breadcrumb "Home" 39px wide → min-w-11 centred.
5. List-property area input squeezed to 30px wide at 375px (area-unit select's `w-full` conflicted with its width class) → select given explicit non-full width, input flex-1 min-w-0.
6. Gallery thumbnail images had empty alt → real alt text.
7. At 320px the NEW badge was partially hidden under the favourite heart → badge row constrained (right-14) so it wraps clear.

Harness corrections during QA (not product defects): price-band expectation (3 listings in Rs. 3–6 crore, not 4), favourite locator re-resolving after aria-label change, lab()/oklab() computed-colour parsing via canvas, slower scroll so lazy images load before measurement.

## SRS acceptance criteria
1. Navigation works — DONE. 2. Search works — DONE. 3. All filters work — DONE.
4. Sorting works — DONE. 5. Property detail pages work — DONE (12/12).
6. Property gallery works — DONE. 7. Inquiry form validates — DONE.
8. Property submission form frontend demo — DONE (not-published stated).
9. Mobile layout works — DONE (320–430 verified). 10. No broken images — DONE.
11. No console errors — DONE. 12. No horizontal overflow — DONE.
13. Demonstration data clearly identified — DONE (fictional labels throughout).
14. Deployed and publicly accessible — PENDING Phase I (GitHub push + Vercel deploy + NEXT_PUBLIC_SITE_URL + live verification), awaiting approval.
