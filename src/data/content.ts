import type { PropertyType, Transaction } from "@/data/properties";

export const agency = {
  name: "ESTATE & CO.",
  tagline: "Find a Place to Call Home",
  description:
    "ESTATE & CO. is a premium real estate concept for Islamabad and Rawalpindi — curated houses, apartments, villas, commercial spaces and plots, presented with transparent guidance.",
  phoneDisplay: "+92 300 0000000",
  phoneHref: "tel:+923000000000",
  email: "hello@estateandco.example",
  address: "Blue Area, Islamabad (demo address)",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 7:00 PM" },
    { days: "Sunday", time: "11:00 AM – 5:00 PM" },
  ],
};

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  preset: { type?: PropertyType; transaction?: Transaction };
}

export const categories: Category[] = [
  {
    id: "apartments",
    title: "Apartments",
    description: "City living with Margalla views, from F-11 to Gulberg Greens.",
    image: "/images/category-apartments.jpg",
    imageAlt: "Modern apartment building against a clear sky",
    preset: { type: "Apartment" },
  },
  {
    id: "houses",
    title: "Houses",
    description: "Family houses on quiet streets across the twin cities.",
    image: "/images/category-houses.jpg",
    imageAlt: "Contemporary house facade with large windows",
    preset: { type: "House" },
  },
  {
    id: "luxury-villas",
    title: "Luxury Villas",
    description: "Pools, gardens and privacy in DHA, F-7 and Bani Gala.",
    image: "/images/category-villas.jpg",
    imageAlt: "Luxury villa with a swimming pool",
    preset: { type: "Luxury Villa" },
  },
  {
    id: "commercial",
    title: "Commercial Properties",
    description: "Offices and floors on the city's growth corridors.",
    image: "/images/category-commercial.jpg",
    imageAlt: "Glass commercial towers seen from below",
    preset: { type: "Commercial" },
  },
  {
    id: "plots",
    title: "Plots",
    description: "Build your own landmark on a level, well-located plot.",
    image: "/images/category-plots.jpg",
    imageAlt: "Open land at sunset",
    preset: { type: "Plot" },
  },
  {
    id: "rental",
    title: "Rental Properties",
    description: "Furnished homes and apartments, ready to move into.",
    image: "/images/category-rental.jpg",
    imageAlt: "Bright rental apartment living room",
    preset: { transaction: "rent" },
  },
];

export const whyChooseUs = [
  {
    title: "Verified Listings",
    text: "Every home we present is checked for clear ownership details and accurate particulars before it reaches you.",
  },
  {
    title: "Professional Guidance",
    text: "Seasoned consultants who know the twin cities street by street — and explain every step in plain language.",
  },
  {
    title: "Transparent Communication",
    text: "No hidden charges, no vague promises. Prices, paperwork and timelines are laid out before you commit.",
  },
  {
    title: "Customer-Focused Service",
    text: "From the first viewing to the final signature, one dedicated consultant stays with you throughout.",
  },
];

export interface Testimonial {
  name: string;
  experience: string;
  rating: number;
  quote: string;
}

/** Demonstration testimonials — invented for this concept website. */
export const testimonials: Testimonial[] = [
  {
    name: "Ayesha & Bilal Khan",
    experience: "Bought a family house in Bahria Town (demo story)",
    rating: 5,
    quote:
      "They shortlisted only homes that matched our budget and school run, then handled the paperwork end to end. The whole move felt calm.",
  },
  {
    name: "Dr. Omar Farooq",
    experience: "Rented an apartment in E-11 (demo story)",
    rating: 5,
    quote:
      "Relocating from Karachi, I needed a furnished place fast. Within a week I had keys, a clear lease and zero surprises.",
  },
  {
    name: "Sarah Mitchell",
    experience: "Sold a villa in DHA (demo story)",
    rating: 4,
    quote:
      "Honest pricing advice and beautiful presentation brought serious buyers quickly. Communication was clear at every stage.",
  },
];

export const faqs = [
  {
    q: "How can I schedule a property visit?",
    a: "Send an inquiry through the form on this page or call the office, and a consultant will arrange a viewing at a time that suits you. On this demonstration website the form does not send anything — it simply shows how the real booking flow would work.",
  },
  {
    q: "Can I list my property?",
    a: "Yes. Use the List Your Property form below to share your home's details and photos. In the live service a consultant would then verify the particulars, agree a pricing strategy with you and prepare the listing.",
  },
  {
    q: "Are the displayed properties available?",
    a: "No. Every property, price, agent and testimonial on this website is fictional demonstration content created to present the ESTATE & CO. concept. None of the homes shown are available for sale or rent.",
  },
  {
    q: "How do I contact an agent?",
    a: "Each property page shows its consultant with phone and email, and the Agents section lists the full team. You can also send a general inquiry and we will route it to the right specialist.",
  },
  {
    q: "What information is needed to list a property?",
    a: "Your contact details, the property's location, type, size (Marla, Kanal or square feet), bedrooms and bathrooms, your expected price, a short description and clear photographs. Ownership documents are verified privately before any real listing goes live.",
  },
];
