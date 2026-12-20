import type { Property, PropertyType, Transaction } from "@/data/properties";

export interface PropertyFilters {
  location: string;
  type: PropertyType | "all";
  transaction: Transaction | "all";
  minPrice: number | null;
  maxPrice: number | null;
  minBedrooms: number;
}

export const emptyFilters: PropertyFilters = {
  location: "",
  type: "all",
  transaction: "all",
  minPrice: null,
  maxPrice: null,
  minBedrooms: 0,
};

export function isFiltering(f: PropertyFilters): boolean {
  return (
    f.location.trim() !== "" ||
    f.type !== "all" ||
    f.transaction !== "all" ||
    f.minPrice !== null ||
    f.maxPrice !== null ||
    f.minBedrooms > 0
  );
}

export function filterProperties(list: Property[], f: PropertyFilters): Property[] {
  const q = f.location.trim().toLowerCase();
  return list.filter((p) => {
    if (q && !`${p.title} ${p.location} ${p.areaName}`.toLowerCase().includes(q)) return false;
    if (f.type !== "all" && p.type !== f.type) return false;
    if (f.transaction !== "all" && p.transaction !== f.transaction) return false;
    if (f.minPrice !== null && p.price < f.minPrice) return false;
    if (f.maxPrice !== null && p.price > f.maxPrice) return false;
    if (f.minBedrooms > 0 && p.bedrooms < f.minBedrooms) return false;
    return true;
  });
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "newest";

export function sortProperties(list: Property[], sort: SortKey): Property[] {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "newest":
      return copy.sort((a, b) => b.listingDate.localeCompare(a.listingDate));
    default:
      return copy.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          b.listingDate.localeCompare(a.listingDate),
      );
  }
}
