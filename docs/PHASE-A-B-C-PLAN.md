# ESTATE & CO. — Phases A/B/C Plan (Project 03, Basit's personal favourite)

SRS received 2026-12-20. Frontend only. Next.js + TypeScript + Tailwind 4 + Lucide, React state, local TS property data.
Extra-detail mandate from Basit: focus on every detail, make it as enjoyable/premium as possible.
Security headers from day one (CSP, nosniff, DENY, Referrer/Permissions, poweredByHeader off).

## Requirement checklist (SRS §5–10)
- [ ] Navbar: logo, Home/Buy/Rent/Properties/About/Contact, List Your Property CTA, sticky, active state, mobile menu, smooth scroll. Buy/Rent nav preset the listing filter.
- [ ] Hero: "FIND A PLACE TO CALL HOME.", supporting line, architectural bg, search interface in hero, Explore Properties CTA
- [ ] Search: location input (case-insensitive), type dropdown, Buy/Rent toggle, min/max price, bedrooms, Search + Reset, active-filter chips, empty state, results count; filters local data live
- [ ] Featured: 6 cards photo/title/location/price/type/beds/baths/area+unit/status/View Details, featured label, hover zoom; fictional demo labelled
- [ ] All properties grid (12+ records) with full filter+sort: location, buy/rent, category, min/max price, bedrooms; sort price ↑↓, newest, featured; filters+sort together
- [ ] Categories: Apartments, Houses, Luxury Villas, Commercial, Plots, Rental — photo/title/description/Explore (Explore presets filter + scrolls to results)
- [ ] About: intro, mission, philosophy, team image, story; no fabricated numbers/credentials
- [ ] Why Choose Us: Verified Listings, Professional Guidance, Transparent Communication, Customer-Focused Service (service values, not certifications)
- [ ] Property detail pages: individual route per property /properties/[slug] (SSG), title/images/price/location/type/beds/baths/covered area/description/features/status/agent contact; gallery main viewer + thumbnails + prev/next + lightbox + Escape + focus trap; similar properties; inquiry CTA preselects property
- [ ] Agents: 4 fictional labelled, photo/name/position/specialization/contact/View Profile (profile modal or detail section)
- [ ] Testimonials: 3 demo labelled, name/review/rating/property experience
- [ ] Inquiry form: name/email/phone/selected property/inquiry type/message, validation (PK phone), demo-only success/error feedback
- [ ] List Your Property form: owner/contact/email/title/type/location/expected price/beds/baths/area/description + image select with local preview (object URLs, remove, type/size checks), confirmation states NOT published (demo)
- [ ] FAQ: 5 SRS questions accessible accordion
- [ ] Contact: office address/phone/email/hours/map preview/directions + contact form (validated, demo-only)
- [ ] Footer: logo, intro, nav, categories, contact, socials, legal Privacy/Terms routes, copyright
- [ ] Data: ≥12 fictional records id/title/location/price/type/transaction/beds/baths/area/description/features/images/featured/listing date/status/agent; clearly fictional
- [ ] SEO metadata per page incl. property pages, OG (NEXT_PUBLIC_SITE_URL), semantic, alt, lazy, clean URLs
- [ ] Responsive 320/375/430/768/1024/1440, search stacks mobile, cards fit, gallery touch-friendly, tap ≥44px, no overflow
- [ ] Acceptance 1–14 incl. deployed public URL (GitHub + Vercel)

## Design system
- Colours: bg #FFFFFF, secondary #F5F5F3, text #171717, muted #737373, accent brass #B08D57, border #E5E5E5, dark section #171717
- Type: Playfair Display headings, Inter body/buttons medium, generous whitespace, architectural imagery, refined cards, subtle motion, reduced-motion respected. Contrast: brass small text darkened variant if needed (QA lesson from Project 02).

## Extra-detail touches (favourite project)
- PKR price formatting in crore/lakh style (e.g. Rs. 4.25 Crore, Rs. 85 Lakh, rent Rs. 1,50,000/month) with exact figure on detail page
- Area in Marla/Kanal + sq ft conversion shown
- Favourite/save heart on cards (local state), compare-ready card meta, status badges (For Sale/For Rent/New/Featured)
- Search results count + active filter chips with individual clear, sort control, empty state with reset
- Detail page: sticky inquiry/agent card, features grid with icons, gallery counter, similar properties, breadcrumb
- Smooth reveal-on-scroll (IntersectionObserver, reduced-motion safe), image hover zoom, elegant dividers/eyebrows

## Architecture
src/app (layout, page, properties/[slug], privacy, terms, icon), components/layout, components/sections, components/property (PropertyCard, PropertyGrid, PropertySearch, PropertyFilters, PropertyGallery), components/ui, data (properties, agents, content), lib (format price/area, filtering/sorting pure functions, validation). Images local public/images Unsplash licence-clear visually verified. QA harness scripts/qa.mjs.

## Proposed defaults (Basit approve/change)
- Market: Islamabad/Rawalpindi fictional listings — DHA, Bahria Town, F-7, F-11, G-13, E-11, Bani Gala, Gulberg Greens etc., clearly fictional demo
- 12 listings mix: houses, apartments, luxury villas, commercial, plots; buy + rent; prices PKR (rent/month, sale crore/lakh); area Marla/Kanal/sqft
- Office: labelled demo, Blue Area Islamabad; +92 300 0000000; hello@estateandco.example; hours Mon–Sat 9AM–7PM, Sun 11AM–5PM
- 4 fictional agents labelled; testimonials demo labelled
- Detail pages real routes /properties/[slug]; inquiry preselects property; List Your Property image preview local only, not published
- Map preview panel + real Maps/directions links
- Repo Basitshah07/estate-and-co public + Vercel Hobby, no card

## Phases
D homepage (nav/hero+search/featured/categories) screenshots review. E remaining (all-properties filter/sort, about, why, detail pages+gallery, agents, testimonials, inquiry, list-your-property, FAQ, contact, footer/legal). F/G QA matrix. H fixes. I GitHub+Vercel+env+live verify.
