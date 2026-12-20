"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { properties } from "@/data/properties";
import {
  emptyFilters,
  filterProperties,
  isFiltering,
  sortProperties,
  type PropertyFilters,
  type SortKey,
} from "@/lib/filtering";

interface SearchState {
  filters: PropertyFilters;
  setFilters: (f: PropertyFilters) => void;
  patchFilters: (patch: Partial<PropertyFilters>) => void;
  resetFilters: () => void;
  sort: SortKey;
  setSort: (s: SortKey) => void;
  filtering: boolean;
  results: typeof properties;
  favourites: Set<string>;
  toggleFavourite: (id: string) => void;
  /** Slug preselected in the inquiry form (from a card or detail page). */
  inquiryProperty: string;
  setInquiryProperty: (slug: string) => void;
  showAll: boolean;
  setShowAll: (v: boolean) => void;
}

const Ctx = createContext<SearchState | null>(null);

export function scrollToProperties() {
  document
    .getElementById("properties")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<PropertyFilters>(emptyFilters);
  const [sort, setSort] = useState<SortKey>("featured");
  const [favourites, setFavourites] = useState<Set<string>>(new Set());
  const [inquiryProperty, setInquiryProperty] = useState("");
  const [showAll, setShowAll] = useState(false);
  const urlInitDone = useRef(false);

  // Deep links from detail/legal pages: /?transaction=rent#properties,
  // /?type=Apartment#properties, /?property=<slug>#inquiry
  useEffect(() => {
    if (urlInitDone.current) return;
    urlInitDone.current = true;
    const timer = setTimeout(() => {
    const params = new URLSearchParams(window.location.search);
    const transaction = params.get("transaction");
    const type = params.get("type");
    const property = params.get("property");
    if (transaction === "buy" || transaction === "rent" || type) {
      setFilters({
        ...emptyFilters,
        transaction: transaction === "buy" || transaction === "rent" ? transaction : "all",
        type: (type as PropertyFilters["type"]) ?? "all",
      });
    }
    if (property && properties.some((p) => p.slug === property)) {
      setInquiryProperty(property);
    }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const patchFilters = useCallback((patch: Partial<PropertyFilters>) => {
    setFilters((f) => ({ ...f, ...patch }));
  }, []);

  const resetFilters = useCallback(() => { setFilters(emptyFilters); setShowAll(false); }, []);

  const toggleFavourite = useCallback((id: string) => {
    setFavourites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const value = useMemo<SearchState>(() => {
    const filtering = isFiltering(filters);
    const base = filtering
      ? filterProperties(properties, filters)
      : showAll
        ? properties
        : properties.filter((p) => p.featured);
    return {
      filters,
      setFilters,
      patchFilters,
      resetFilters,
      sort,
      setSort,
      filtering,
      results: sortProperties(base, sort),
      favourites,
      toggleFavourite,
      inquiryProperty,
      setInquiryProperty,
      showAll,
      setShowAll,
    };
  }, [filters, sort, favourites, inquiryProperty, showAll, patchFilters, resetFilters, toggleFavourite]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSearch(): SearchState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useSearch must be used within SearchProvider");
  return ctx;
}
