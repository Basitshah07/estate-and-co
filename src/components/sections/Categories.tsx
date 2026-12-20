"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/content";
import { properties } from "@/data/properties";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { scrollToProperties, useSearch } from "@/components/property/SearchContext";
import { Reveal } from "@/components/ui/Reveal";

function countFor(preset: (typeof categories)[number]["preset"]): number {
  return properties.filter(
    (p) =>
      (!preset.type || p.type === preset.type) &&
      (!preset.transaction || p.transaction === preset.transaction),
  ).length;
}

export function Categories() {
  const { setFilters } = useSearch();

  const explore = (preset: (typeof categories)[number]["preset"]) => {
    setFilters({
      location: "",
      type: preset.type ?? "all",
      transaction: preset.transaction ?? "all",
      minPrice: null,
      maxPrice: null,
      minBedrooms: 0,
    });
    scrollToProperties();
  };

  return (
    <section id="categories" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Property Categories"
          title="Browse by the life you imagine"
          intro="From a first apartment to a two-kanal villa, start with the kind of home you are looking for — we will filter the catalogue for you."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} delay={(i % 3) * 90}>
              <article className="group relative overflow-hidden bg-night">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover opacity-90 transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="inline-block bg-black/45 px-2 py-1 text-[11px] font-semibold tracking-[0.24em] text-white uppercase backdrop-blur-sm">
                    {countFor(cat.preset)} demo listings
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-medium text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-white/80">
                    {cat.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => explore(cat.preset)}
                    aria-label={`Explore ${cat.title}`}
                    className="mt-4 flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:text-brass"
                  >
                    Explore
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
