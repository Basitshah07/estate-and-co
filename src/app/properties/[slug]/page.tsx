import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpDown,
  Bath,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronRight,
  Dumbbell,
  Landmark,
  Mail,
  Maximize,
  Mountain,
  Phone,
  Route,
  Ruler,
  ShieldCheck,
  Snowflake,
  Sofa,
  Square,
  Sun,
  Trees,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { properties } from "@/data/properties";
import { agents } from "@/data/agents";
import { formatArea, formatExactPrice, formatPrice } from "@/lib/format";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { PropertyCard } from "@/components/property/PropertyCard";
import { EnquireButton } from "@/components/property/EnquireButton";
import { SectionHeading } from "@/components/layout/SectionHeading";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  if (!property) return { title: "Property not found | ESTATE & CO." };
  const title = `${property.title}, ${property.location} | ESTATE & CO.`;
  const description = `${formatPrice(property)} · ${property.type} ${property.status.toLowerCase()} in ${property.location}. ${property.description} Fictional demonstration listing.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [{ url: property.images[0].src, alt: property.images[0].alt }],
    },
  };
}

const featureIcons: Record<string, LucideIcon> = {
  "Private pool": Waves,
  Parking: Car,
  "Parking for 4 cars": Car,
  "Parking for 6 cars": Car,
  Garden: Trees,
  Security: ShieldCheck,
  "Air conditioning": Snowflake,
  Balcony: Sun,
  Furnished: Sofa,
  "Lift access": ArrowUpDown,
  "Rooftop terrace": Sun,
  "Home theatre": Dumbbell,
  "Servant quarter": Square,
  "Guest annexe": Square,
  "Lake view": Mountain,
  "Generator backup": Zap,
  "Park facing": Trees,
  "Wide boulevard": Route,
  "Corner plot": Landmark,
};

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties.find((p) => p.slug === slug);
  if (!property) notFound();
  const agent = agents.find((a) => a.id === property.agentId) ?? agents[0];
  const similar = properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.type === property.type || p.transaction === property.transaction),
    )
    .sort(
      (a, b) =>
        Number(b.type === property.type) - Number(a.type === property.type) ||
        Number(b.transaction === property.transaction) -
          Number(a.transaction === property.transaction) ||
        b.listingDate.localeCompare(a.listingDate),
    )
    .slice(0, 3);
  const listed = new Date(`${property.listingDate}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const facts = [
    ...(property.bedrooms > 0
      ? [{ Icon: BedDouble, label: "Bedrooms", value: String(property.bedrooms) }]
      : []),
    ...(property.bathrooms > 0
      ? [{ Icon: Bath, label: "Bathrooms", value: String(property.bathrooms) }]
      : []),
    { Icon: Ruler, label: "Plot / unit area", value: formatArea(property) },
    ...(property.coveredAreaSqft
      ? [
          {
            Icon: Maximize,
            label: "Covered area",
            value: `${property.coveredAreaSqft.toLocaleString("en-US")} sq ft`,
          },
        ]
      : []),
    { Icon: CalendarDays, label: "Listed (demo)", value: listed },
  ];

  return (
    <>
      <Navbar />
      <main className="bg-white pt-[4.5rem]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href="/" className="flex min-h-11 min-w-11 items-center justify-center hover:text-brass-dark">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link href="/#properties" className="flex min-h-11 min-w-11 items-center justify-center hover:text-brass-dark">
                  Properties
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-medium text-ink">
                {property.title}
              </li>
            </ol>
          </nav>

          <div className="mt-2 flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-2xl">
              <p className="flex flex-wrap gap-2">
                <span className="bg-ink px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                  {property.status}
                </span>
                <span className="border border-brass/70 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-brass-dark uppercase">
                  {property.type}
                </span>
                {property.featured ? (
                  <span className="bg-brass-dark px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
                    Featured
                  </span>
                ) : null}
              </p>
              <h1 className="mt-4 font-display text-4xl leading-tight font-medium text-balance text-ink sm:text-5xl">
                {property.title}
              </h1>
              <p className="mt-2 text-base text-muted">{property.location}</p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-display text-4xl font-semibold text-brass-dark">
                {formatPrice(property)}
              </p>
              <p className="mt-1 text-sm text-muted">
                {formatExactPrice(property.price)}
                {property.transaction === "rent" ? " per month" : ""} · demonstration price
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="min-w-0">
              <PropertyGallery images={property.images} title={property.title} />

              <ul className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
                {facts.map(({ Icon, label, value }) => (
                  <li key={label} className="bg-mist px-4 py-5">
                    <Icon className="h-5 w-5 text-brass-dark" aria-hidden />
                    <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                      {label}
                    </p>
                    <p className="mt-0.5 text-[15px] font-semibold text-ink">{value}</p>
                  </li>
                ))}
              </ul>

              <section aria-labelledby="about-property" className="mt-12">
                <h2 id="about-property" className="font-display text-3xl font-medium text-ink">
                  About this property
                </h2>
                <span aria-hidden className="mt-3 block h-px w-14 bg-brass" />
                <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/85">
                  {property.description}
                </p>
                <p className="mt-4 max-w-3xl border-l-2 border-brass bg-mist px-4 py-3 text-sm leading-relaxed text-muted">
                  This is a fictional demonstration listing created for the ESTATE &amp; CO.
                  concept website. The property, price and availability are not real.
                </p>
              </section>

              <section aria-labelledby="property-features" className="mt-12">
                <h2 id="property-features" className="font-display text-3xl font-medium text-ink">
                  Features &amp; amenities
                </h2>
                <span aria-hidden className="mt-3 block h-px w-14 bg-brass" />
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {property.features.map((feature) => {
                    const Icon = featureIcons[feature] ?? Check;
                    return (
                      <li
                        key={feature}
                        className="flex min-h-12 items-center gap-3 border border-line px-4 py-3 text-[15px] font-medium text-ink"
                      >
                        <Icon className="h-5 w-5 shrink-0 text-brass-dark" aria-hidden />
                        {feature}
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-line bg-white shadow-[0_24px_50px_-30px_rgba(23,23,23,0.35)]">
                <div className="bg-night px-6 py-5 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-brass uppercase">
                    Your consultant
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <Image
                      src={agent.photo}
                      alt={agent.photoAlt}
                      width={72}
                      height={72}
                      className="h-[4.5rem] w-[4.5rem] rounded-full object-cover"
                    />
                    <div>
                      <p className="font-display text-xl font-medium">{agent.name}</p>
                      <p className="text-sm text-white/70">{agent.position}</p>
                      <p className="text-sm text-brass">{agent.specialization}</p>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-5">
                  <p className="text-sm leading-relaxed text-muted">
                    Interested in this demonstration listing? Send an inquiry and it will be
                    pre-filled with this property.
                  </p>
                  <EnquireButton slug={property.slug} />
                  <a
                    href={`tel:${agent.phone.replace(/\s/g, "")}`}
                    className="mt-3 flex min-h-12 items-center justify-center gap-2 border border-line text-sm font-semibold text-ink transition-colors hover:border-brass-dark hover:text-brass-dark"
                  >
                    <Phone className="h-4 w-4" aria-hidden /> {agent.phone}
                  </a>
                  <a
                    href={`mailto:${agent.email}`}
                    className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-medium break-all text-muted transition-colors hover:text-brass-dark"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden /> {agent.email}
                  </a>
                  <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                    Fictional agent profile and demo contact details — no real person is
                    associated with this listing.
                  </p>
                </div>
              </div>
              <Link
                href="/#properties"
                className="mt-5 flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brass-dark"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden /> Back to all properties
              </Link>
            </aside>
          </div>

          <section aria-labelledby="similar-properties" className="mt-20">
            <SectionHeading
              eyebrow="Keep Exploring"
              title="Similar properties"
              intro="More fictional demonstration listings in a similar spirit."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
