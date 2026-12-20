export type PropertyType =
  | "Apartment"
  | "House"
  | "Luxury Villa"
  | "Commercial"
  | "Plot";

export type Transaction = "buy" | "rent";

export interface PropertyImage {
  src: string;
  alt: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  areaName: string;
  city: "Islamabad" | "Rawalpindi";
  price: number; // PKR; per month when transaction === "rent"
  type: PropertyType;
  transaction: Transaction;
  bedrooms: number;
  bathrooms: number;
  area: { value: number; unit: "Marla" | "Kanal" | "Sq Ft"; sqft: number };
  coveredAreaSqft?: number;
  description: string;
  features: string[];
  images: PropertyImage[];
  featured: boolean;
  status: "For Sale" | "For Rent";
  listingDate: string; // ISO date
  agentId: string;
}

const img = (name: string, alt: string): PropertyImage => ({
  src: `/images/${name}.jpg`,
  alt,
});

/**
 * Fictional demonstration listings for the ESTATE & CO. concept website.
 * None of these properties are real or available.
 */
export const properties: Property[] = [
  {
    id: "p01",
    slug: "contemporary-villa-dha-phase-6",
    title: "Contemporary Villa with Pool",
    location: "DHA Phase 6, Islamabad",
    areaName: "DHA",
    city: "Islamabad",
    price: 220_000_000,
    type: "Luxury Villa",
    transaction: "buy",
    bedrooms: 5,
    bathrooms: 6,
    area: { value: 1, unit: "Kanal", sqft: 5445 },
    coveredAreaSqft: 6500,
    description:
      "A striking double-height villa arranged around a private pool terrace, with floor-to-ceiling glass, a designer kitchen and a serene master suite overlooking the garden.",
    features: ["Private pool", "Parking for 4 cars", "Garden", "Security", "Air conditioning", "Home theatre"],
    images: [
      img("villa-dha-1", "Modern white villa with a private swimming pool at dusk"),
      img("villa-dha-2", "Elegant open-plan living room with garden views"),
      img("villa-dha-3", "Bright lounge with staircase and full-height windows"),
      img("villa-dha-4", "Spa-style bathroom with freestanding bath"),
    ],
    featured: true,
    status: "For Sale",
    listingDate: "2026-12-14",
    agentId: "a1",
  },
  {
    id: "p02",
    slug: "family-house-bahria-town-phase-8",
    title: "Elegant Family House",
    location: "Bahria Town Phase 8, Rawalpindi",
    areaName: "Bahria Town",
    city: "Rawalpindi",
    price: 42_500_000,
    type: "House",
    transaction: "buy",
    bedrooms: 4,
    bathrooms: 5,
    area: { value: 10, unit: "Marla", sqft: 2723 },
    coveredAreaSqft: 3400,
    description:
      "A calm, light-filled family house with a double-height entrance, open kitchen and a private lawn — moments from parks, schools and the Bahria Town commercial hub.",
    features: ["Parking", "Garden", "Security", "Air conditioning", "Servant quarter"],
    images: [
      img("house-bahria-1", "Modern family house with lawn at dusk"),
      img("house-bahria-2", "Warm living room with gallery wall"),
      img("house-bahria-3", "Kitchen island with breakfast stools"),
      img("house-bahria-4", "Master bedroom with upholstered bed"),
    ],
    featured: true,
    status: "For Sale",
    listingDate: "2026-12-11",
    agentId: "a2",
  },
  {
    id: "p03",
    slug: "skyline-apartment-f-11",
    title: "Skyline Apartment",
    location: "F-11 Markaz, Islamabad",
    areaName: "F-11",
    city: "Islamabad",
    price: 28_500_000,
    type: "Apartment",
    transaction: "buy",
    bedrooms: 3,
    bathrooms: 3,
    area: { value: 1850, unit: "Sq Ft", sqft: 1850 },
    coveredAreaSqft: 1850,
    description:
      "A corner apartment above F-11 Markaz with Margalla-facing windows, a generous lounge and a kitchen made for slow Sunday mornings.",
    features: ["Balcony", "Parking", "Security", "Air conditioning", "Lift access"],
    images: [
      img("apartment-f11-1", "Cosy apartment living room with plants"),
      img("apartment-f11-2", "Open-plan lounge with panoramic windows"),
      img("apartment-f11-3", "Modern white kitchen with island seating"),
      img("apartment-f11-4", "Living room with tan leather sofa"),
    ],
    featured: true,
    status: "For Sale",
    listingDate: "2026-12-08",
    agentId: "a3",
  },
  {
    id: "p04",
    slug: "heritage-residence-f-7",
    title: "Heritage Residence with Pool",
    location: "F-7, Islamabad",
    areaName: "F-7",
    city: "Islamabad",
    price: 320_000_000,
    type: "Luxury Villa",
    transaction: "buy",
    bedrooms: 6,
    bathrooms: 7,
    area: { value: 2, unit: "Kanal", sqft: 10890 },
    coveredAreaSqft: 9800,
    description:
      "An ambassadorial residence in the heart of F-7 — mature gardens, a resort-style pool and reception rooms scaled for entertaining, minutes from Jinnah Super.",
    features: ["Private pool", "Garden", "Parking for 6 cars", "Security", "Air conditioning", "Guest annexe"],
    images: [
      img("house-f7-1", "Luxury residence with pool and palm trees"),
      img("house-f7-2", "Formal living room with dark wood floors"),
      img("house-f7-3", "Bright family lounge in neutral tones"),
      img("house-f7-4", "Dining room beside a sculptural staircase"),
    ],
    featured: true,
    status: "For Sale",
    listingDate: "2026-12-05",
    agentId: "a1",
  },
  {
    id: "p05",
    slug: "margalla-view-apartment-e-11",
    title: "Margalla View Apartment",
    location: "E-11, Islamabad",
    areaName: "E-11",
    city: "Islamabad",
    price: 150_000,
    type: "Apartment",
    transaction: "rent",
    bedrooms: 3,
    bathrooms: 3,
    area: { value: 1650, unit: "Sq Ft", sqft: 1650 },
    coveredAreaSqft: 1650,
    description:
      "Wake up to the Margallas. A furnished three-bedroom apartment with a wraparound balcony, dedicated parking and round-the-clock building security.",
    features: ["Furnished", "Balcony", "Parking", "Security", "Air conditioning"],
    images: [
      img("apartment-e11-1", "Apartment living room with blue sofa"),
      img("apartment-e11-2", "Classic white living room with fireplace"),
      img("apartment-e11-3", "Living room with deep green feature wall"),
      img("apartment-e11-4", "Dining area with pendant lighting"),
    ],
    featured: false,
    status: "For Rent",
    listingDate: "2026-12-13",
    agentId: "a4",
  },
  {
    id: "p06",
    slug: "modern-house-g-13",
    title: "Modern Corner House",
    location: "G-13, Islamabad",
    areaName: "G-13",
    city: "Islamabad",
    price: 34_000_000,
    type: "House",
    transaction: "buy",
    bedrooms: 4,
    bathrooms: 4,
    area: { value: 8, unit: "Marla", sqft: 2178 },
    coveredAreaSqft: 2900,
    description:
      "A sharp corner house near the G-13 green belt with a double-height lounge, rooftop terrace and a kitchen that opens onto the courtyard.",
    features: ["Parking", "Rooftop terrace", "Security", "Air conditioning"],
    images: [
      img("house-g13-3", "Modern house exterior with dark cladding"),
      img("house-g13-2", "Soft neutral living room with round mirrors"),
      img("house-g13-4", "Dining room with emerald chairs"),
      img("house-g13-1", "House exterior glowing at night"),
    ],
    featured: false,
    status: "For Sale",
    listingDate: "2026-12-02",
    agentId: "a2",
  },
  {
    id: "p07",
    slug: "lakeview-villa-bani-gala",
    title: "Lakeview Villa",
    location: "Bani Gala, Islamabad",
    areaName: "Bani Gala",
    city: "Islamabad",
    price: 147_500_000,
    type: "Luxury Villa",
    transaction: "buy",
    bedrooms: 5,
    bathrooms: 6,
    area: { value: 2, unit: "Kanal", sqft: 10890 },
    coveredAreaSqft: 7200,
    description:
      "A private retreat above Rawal Lake — infinity-edge pool, glass-walled living spaces and sunsets that need no filter, twenty minutes from the city.",
    features: ["Private pool", "Garden", "Parking", "Security", "Air conditioning", "Lake view"],
    images: [
      img("villa-bani-1", "White villa with curved pool under blue sky"),
      img("villa-bani-2", "Minimal master bedroom with garden doors"),
      img("villa-bani-3", "Open living space with floating staircase"),
      img("villa-bani-4", "Villa exterior framed by mature trees"),
    ],
    featured: true,
    status: "For Sale",
    listingDate: "2026-12-15",
    agentId: "a1",
  },
  {
    id: "p08",
    slug: "commercial-floor-gulberg-greens",
    title: "Commercial Floor, Gulberg Greens",
    location: "Gulberg Greens, Islamabad",
    areaName: "Gulberg Greens",
    city: "Islamabad",
    price: 69_000_000,
    type: "Commercial",
    transaction: "buy",
    bedrooms: 0,
    bathrooms: 2,
    area: { value: 3200, unit: "Sq Ft", sqft: 3200 },
    coveredAreaSqft: 3200,
    description:
      "A full commercial floor on the Gulberg Expressway corridor — open-plan workspace, meeting rooms and dedicated parking, suited to a head office or clinic.",
    features: ["Parking", "Security", "Air conditioning", "Lift access", "Generator backup"],
    images: [
      img("commercial-gulberg-1", "Minimal office corridor with dark finishes"),
      img("commercial-gulberg-2", "Industrial-style meeting space with glass walls"),
      img("commercial-gulberg-3", "Glass towers reflecting golden light"),
      img("commercial-gulberg-4", "Commercial towers seen from below"),
    ],
    featured: false,
    status: "For Sale",
    listingDate: "2026-11-28",
    agentId: "a3",
  },
  {
    id: "p09",
    slug: "kanal-plot-dha-phase-5",
    title: "1 Kanal Plot, DHA Phase 5",
    location: "DHA Phase 5, Islamabad",
    areaName: "DHA",
    city: "Islamabad",
    price: 56_000_000,
    type: "Plot",
    transaction: "buy",
    bedrooms: 0,
    bathrooms: 0,
    area: { value: 1, unit: "Kanal", sqft: 5445 },
    description:
      "A level, park-facing kanal plot on a wide boulevard in DHA Phase 5 — possession-ready in this demonstration listing, ideal for a bespoke family home.",
    features: ["Park facing", "Wide boulevard", "Corner plot"],
    images: [
      img("plot-dha-1", "Open land at sunset"),
      img("plot-dha-2", "Green fields under a bright sky"),
      img("plot-dha-3", "Golden-hour view over open land"),
    ],
    featured: false,
    status: "For Sale",
    listingDate: "2026-12-09",
    agentId: "a2",
  },
  {
    id: "p10",
    slug: "poolside-house-bahria-town-rent",
    title: "Poolside House for Rent",
    location: "Bahria Town, Rawalpindi",
    areaName: "Bahria Town",
    city: "Rawalpindi",
    price: 275_000,
    type: "House",
    transaction: "rent",
    bedrooms: 4,
    bathrooms: 5,
    area: { value: 10, unit: "Marla", sqft: 2723 },
    coveredAreaSqft: 3600,
    description:
      "Resort living, rented by the month: a furnished poolside house with a shaded terrace, family lounge and a quiet street near the Bahria Town golf course.",
    features: ["Furnished", "Private pool", "Parking", "Garden", "Security", "Air conditioning"],
    images: [
      img("house-bahria-rent-1", "Modern house with private pool"),
      img("house-bahria-rent-2", "Furnished living room with neutral sofas"),
      img("house-bahria-rent-3", "Contemporary house exterior with lawn"),
      img("house-bahria-rent-4", "Master bedroom with dark feature wall"),
    ],
    featured: true,
    status: "For Rent",
    listingDate: "2026-12-12",
    agentId: "a4",
  },
  {
    id: "p11",
    slug: "garden-apartment-gulberg-greens",
    title: "Garden Apartment",
    location: "Gulberg Greens, Islamabad",
    areaName: "Gulberg Greens",
    city: "Islamabad",
    price: 95_000,
    type: "Apartment",
    transaction: "rent",
    bedrooms: 2,
    bathrooms: 2,
    area: { value: 1150, unit: "Sq Ft", sqft: 1150 },
    coveredAreaSqft: 1150,
    description:
      "A bright two-bedroom apartment overlooking the Gulberg Greens parks — ideal first home or pied-à-terre, with covered parking and building security.",
    features: ["Balcony", "Parking", "Security", "Air conditioning"],
    images: [
      img("apartment-gulberg-1", "Apartment living space with red accent chair"),
      img("apartment-gulberg-2", "Calm bedroom with garden view"),
      img("apartment-gulberg-3", "Living room with leather sofa"),
    ],
    featured: false,
    status: "For Rent",
    listingDate: "2026-12-06",
    agentId: "a4",
  },
  {
    id: "p12",
    slug: "classic-house-chaklala-scheme-3",
    title: "Classic Family House",
    location: "Chaklala Scheme 3, Rawalpindi",
    areaName: "Chaklala Scheme 3",
    city: "Rawalpindi",
    price: 29_500_000,
    type: "House",
    transaction: "buy",
    bedrooms: 4,
    bathrooms: 4,
    area: { value: 7, unit: "Marla", sqft: 1906 },
    coveredAreaSqft: 2600,
    description:
      "A well-kept classic house on a tree-lined Chaklala street — drawing room, family lounge and a sunny rear lawn, close to schools and the airport road.",
    features: ["Parking", "Garden", "Security", "Air conditioning"],
    images: [
      img("house-pindi-1", "Classic house with wraparound porch and lawn"),
      img("house-pindi-2", "House with pool and palm trees"),
      img("house-pindi-3", "Suburban houses on a quiet street"),
      img("house-pindi-4", "House with mature trees and front lawn"),
    ],
    featured: false,
    status: "For Sale",
    listingDate: "2026-11-25",
    agentId: "a3",
  },
];

export const featuredProperties = properties.filter((p) => p.featured);
