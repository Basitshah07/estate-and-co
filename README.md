# ESTATE & CO. — Real Estate Agency Demo Website

Premium real estate frontend concept for Islamabad & Rawalpindi: hero property
search, featured listings with live filtering/sorting, and property categories.

**All listings, agents, prices and testimonials are fictional demonstration
content.** No property shown is available for sale or rent.

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS 4 · Lucide icons · React state.
No backend; search runs against local demonstration data in `src/data/`.

## Run locally
```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
```

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin so Open Graph images use the
production domain.

## Screenshots

Real screens from the running site (live: https://estate-and-co-mu.vercel.app):

![Home](docs/screenshots/home.svg)

*Homepage with featured listings.*

![Listing detail](docs/screenshots/listing-detail.svg)

*Property detail page.*

![Mobile](docs/screenshots/mobile.svg)

*Mobile view.*

