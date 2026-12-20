"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bath, BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatAreaShort, formatPrice } from "@/lib/format";
import { useSearch } from "@/components/property/SearchContext";

export function PropertyCard({ property }: { property: Property }) {
  const { favourites, toggleFavourite, setInquiryProperty } = useSearch();
  const saved = favourites.has(property.id);
  // "New" = listed within the demo catalogue's most recent fortnight.
  const isNew = property.listingDate >= "2026-12-08";

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-20px_rgba(23,23,23,0.28)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0].src}
          alt={property.images[0].alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 right-14 left-3 flex flex-wrap gap-2">
          <span className="bg-ink/90 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
            {property.status}
          </span>
          {property.featured ? (
            <span className="bg-brass-dark px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              Featured
            </span>
          ) : null}
          {isNew ? (
            <span className="bg-white px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-brass-dark uppercase">
              New
            </span>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => toggleFavourite(property.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${property.title} from favourites` : `Save ${property.title} to favourites`}
          className="absolute top-2 right-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 shadow transition-transform hover:scale-105"
        >
          <Heart
            className={`h-5 w-5 ${saved ? "fill-brass-dark text-brass-dark" : "text-ink/70"}`}
            aria-hidden
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-[1.55rem] leading-none font-semibold text-brass-dark">
          {formatPrice(property)}
        </p>
        <h3 className="mt-2.5 font-display text-xl leading-snug font-medium text-ink">
          {property.title}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4 shrink-0 text-brass" aria-hidden />
          {property.location}
        </p>

        <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-ink/80">
          {property.bedrooms > 0 ? (
            <li className="flex items-center gap-1.5">
              <BedDouble className="h-4.5 w-4.5 text-brass-dark" aria-hidden />
              {property.bedrooms} Beds
            </li>
          ) : null}
          {property.bathrooms > 0 ? (
            <li className="flex items-center gap-1.5">
              <Bath className="h-4.5 w-4.5 text-brass-dark" aria-hidden />
              {property.bathrooms} Baths
            </li>
          ) : null}
          <li className="flex items-center gap-1.5">
            <Ruler className="h-4.5 w-4.5 text-brass-dark" aria-hidden />
            {formatAreaShort(property)}
          </li>
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 pt-5">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
            {property.type}
          </span>
          <span className="flex items-center gap-4">
            <Link
              href={`/?property=${property.slug}#inquiry`}
              prefetch={false}
              onClick={() => setInquiryProperty(property.slug)}
              className="flex min-h-11 items-center text-sm font-semibold text-brass-dark underline-offset-4 transition-colors hover:text-ink hover:underline"
              aria-label={`Enquire about ${property.title}`}
            >
              Enquire
            </Link>
            <Link
            href={`/properties/${property.slug}`}
            prefetch={false}
            className="flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-brass-dark"
            aria-label={`View details of ${property.title}`}
          >
              View Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </span>
        </div>
      </div>
    </article>
  );
}
