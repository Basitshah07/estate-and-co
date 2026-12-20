"use client";

import { RotateCcw, Search } from "lucide-react";
import type { PropertyType } from "@/data/properties";
import { scrollToProperties, useSearch } from "@/components/property/SearchContext";

const types: Array<PropertyType | "all"> = [
  "all",
  "Apartment",
  "House",
  "Luxury Villa",
  "Commercial",
  "Plot",
];

const inputCls =
  "min-h-12 w-full border border-line bg-white px-3.5 text-sm text-ink placeholder:text-muted focus:border-brass focus:outline-none";
const labelCls =
  "mb-1.5 block text-[11px] font-semibold tracking-[0.18em] text-muted uppercase";

function parsePrice(v: string): number | null {
  const n = Number(v.replace(/[^0-9]/g, ""));
  return v.trim() === "" || Number.isNaN(n) || n <= 0 ? null : n;
}

export function PropertySearch() {
  const { filters, patchFilters, resetFilters } = useSearch();

  return (
    <form
      aria-label="Property search"
      className="bg-white p-5 shadow-[0_30px_60px_-25px_rgba(23,23,23,0.35)] sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        scrollToProperties();
      }}
    >
      <div
        role="group"
        aria-label="Buy or rent"
        className="mb-5 inline-flex border border-line p-1"
      >
        {(
          [
            { value: "all", label: "All" },
            { value: "buy", label: "Buy" },
            { value: "rent", label: "Rent" },
          ] as const
        ).map((opt) => (
          <button
            key={opt.value}
            type="button"
            aria-pressed={filters.transaction === opt.value}
            onClick={() => patchFilters({ transaction: opt.value })}
            className={`min-h-11 cursor-pointer px-6 text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors ${
              filters.transaction === opt.value
                ? "bg-ink text-white"
                : "text-muted hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_0.8fr]">
        <div>
          <label htmlFor="search-location" className={labelCls}>
            Location
          </label>
          <input
            id="search-location"
            type="text"
            value={filters.location}
            onChange={(e) => patchFilters({ location: e.target.value })}
            placeholder="DHA, Bahria Town, F-11…"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="search-type" className={labelCls}>
            Property type
          </label>
          <select
            id="search-type"
            value={filters.type}
            onChange={(e) =>
              patchFilters({ type: e.target.value as PropertyType | "all" })
            }
            className={inputCls}
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === "all" ? "All types" : t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="search-min" className={labelCls}>
            Min price (PKR)
          </label>
          <input
            id="search-min"
            type="number"
            inputMode="numeric"
            min={0}
            value={filters.minPrice ?? ""}
            onChange={(e) => patchFilters({ minPrice: parsePrice(e.target.value) })}
            placeholder="No minimum"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="search-max" className={labelCls}>
            Max price (PKR)
          </label>
          <input
            id="search-max"
            type="number"
            inputMode="numeric"
            min={0}
            value={filters.maxPrice ?? ""}
            onChange={(e) => patchFilters({ maxPrice: parsePrice(e.target.value) })}
            placeholder="No maximum"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="search-beds" className={labelCls}>
            Bedrooms
          </label>
          <select
            id="search-beds"
            value={filters.minBedrooms}
            onChange={(e) => patchFilters({ minBedrooms: Number(e.target.value) })}
            className={inputCls}
          >
            <option value={0}>Any</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 bg-brass-dark px-6 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink"
        >
          <Search className="h-4 w-4" aria-hidden />
          Search Properties
        </button>
        <button
          type="button"
          onClick={resetFilters}
          className="flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-line px-6 text-sm font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:border-ink"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Reset Filters
        </button>
      </div>
    </form>
  );
}
