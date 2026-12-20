"use client";

import { SearchX, X } from "lucide-react";
import { properties } from "@/data/properties";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { PropertyCard } from "@/components/property/PropertyCard";
import { useSearch } from "@/components/property/SearchContext";
import { Reveal } from "@/components/ui/Reveal";
import type { SortKey } from "@/lib/filtering";

export function FeaturedProperties() {
  const { filters, patchFilters, resetFilters, filtering, results, sort, setSort, showAll, setShowAll } =
    useSearch();

  const chips: Array<{ label: string; clear: () => void }> = [];
  if (filters.location.trim())
    chips.push({
      label: `Location: ${filters.location.trim()}`,
      clear: () => patchFilters({ location: "" }),
    });
  if (filters.transaction !== "all")
    chips.push({
      label: filters.transaction === "buy" ? "For Sale" : "For Rent",
      clear: () => patchFilters({ transaction: "all" }),
    });
  if (filters.type !== "all")
    chips.push({ label: filters.type, clear: () => patchFilters({ type: "all" }) });
  if (filters.minPrice !== null)
    chips.push({
      label: `Min Rs. ${filters.minPrice.toLocaleString("en-US")}`,
      clear: () => patchFilters({ minPrice: null }),
    });
  if (filters.maxPrice !== null)
    chips.push({
      label: `Max Rs. ${filters.maxPrice.toLocaleString("en-US")}`,
      clear: () => patchFilters({ maxPrice: null }),
    });
  if (filters.minBedrooms > 0)
    chips.push({
      label: `${filters.minBedrooms}+ bedrooms`,
      clear: () => patchFilters({ minBedrooms: 0 }),
    });

  return (
    <section id="properties" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={filtering ? "Search Results" : showAll ? "All Properties" : "Featured Properties"}
            title={filtering ? "Homes matching your search" : showAll ? "The full demonstration catalogue" : "Handpicked for you"}
            intro="Every listing below is a fictional demonstration property, created to show how a real ESTATE & CO. catalogue would feel."
          />
          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm font-medium text-muted">
              Sort
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="min-h-11 border border-line bg-white px-3 text-sm text-ink focus:border-brass focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <p aria-live="polite" className="mt-8 text-sm text-muted">
          Showing{" "}
          <strong className="font-semibold text-ink">{results.length}</strong> of{" "}
          {properties.length} demonstration listings
          {filtering ? "" : showAll ? " — full catalogue" : " — featured selection"}.
        </p>

        {chips.length > 0 ? (
          <ul aria-label="Active filters" className="mt-4 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip.label}>
                <button
                  type="button"
                  onClick={chip.clear}
                  aria-label={`Remove filter ${chip.label}`}
                  className="flex min-h-11 cursor-pointer items-center gap-1.5 border border-brass/60 bg-mist px-3.5 text-sm font-medium text-ink transition-colors hover:border-brass-dark"
                >
                  {chip.label}
                  <X className="h-4 w-4 text-brass-dark" aria-hidden />
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={resetFilters}
                className="flex min-h-11 cursor-pointer items-center px-3 text-sm font-semibold text-brass-dark underline underline-offset-4"
              >
                Clear all
              </button>
            </li>
          </ul>
        ) : null}

        {results.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 90} className="h-full">
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 border border-dashed border-line bg-mist px-6 py-16 text-center">
            <SearchX className="mx-auto h-10 w-10 text-brass-dark" aria-hidden />
            <h3 className="mt-4 font-display text-2xl font-medium text-ink">
              No properties match your search
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
              Try a different location, widen the price range, or clear the filters to
              see the full demonstration catalogue again.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 min-h-12 cursor-pointer bg-ink px-7 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
            >
              Reset Filters
            </button>
          </div>
        )}

        {!filtering ? (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="min-h-12 cursor-pointer border border-ink px-8 text-sm font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-white"
            >
              {showAll
                ? "Show Featured Only"
                : `Browse All ${properties.length} Properties`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
