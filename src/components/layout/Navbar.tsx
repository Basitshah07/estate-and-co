"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { agency } from "@/data/content";
import { scrollToProperties, useSearch } from "@/components/property/SearchContext";

const links = [
  { label: "Home", href: "#home", section: "home" },
  { label: "Properties", href: "#properties", section: "properties" },
  { label: "About", href: "#about", section: "about" },
  { label: "Contact", href: "#contact", section: "contact" },
];

export function Navbar() {
  const { filters, setFilters } = useSearch();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  const base = onHome ? "" : "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["home", "properties", "categories", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const goTransaction = (t: "buy" | "rent") => {
    setFilters({
      location: "",
      type: "all",
      transaction: t,
      minPrice: null,
      maxPrice: null,
      minBedrooms: 0,
    });
    setOpen(false);
    if (onHome) scrollToProperties();
    else router.push("/#properties");
  };

  const linkCls = (isActive: boolean) =>
    `relative flex min-h-11 items-center px-1 text-[13px] font-medium tracking-[0.14em] uppercase transition-colors after:absolute after:bottom-1 after:left-0 after:h-0.5 after:bg-brass after:transition-all ${
      isActive ? "text-brass-dark after:w-full" : "text-ink/80 after:w-0 hover:text-ink hover:after:w-full"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open || !onHome
          ? "border-b border-line bg-white/95 shadow-[0_8px_30px_rgba(23,23,23,0.06)] backdrop-blur"
          : "border-b border-white/20 bg-gradient-to-b from-black/45 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href={`${base}#home`}
          aria-label="ESTATE & CO. — home"
          className={`flex min-h-11 items-center font-display text-[1.35rem] font-semibold tracking-[0.08em] whitespace-nowrap ${
            scrolled || open || !onHome ? "text-ink" : "text-white"
          }`}
        >
          ESTATE <span className="text-brass">&amp;</span> CO.
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <a href={`${base}#home`} aria-current={active === "home" ? "true" : undefined} className={`${linkCls(active === "home")} ${scrolled || !onHome ? "" : "!text-white/90"}`}>
            Home
          </a>
          <button type="button" onClick={() => goTransaction("buy")} className={`${linkCls(filters.transaction === "buy")} cursor-pointer ${scrolled || !onHome ? "" : "!text-white/90"}`}>
            Buy
          </button>
          <button type="button" onClick={() => goTransaction("rent")} className={`${linkCls(filters.transaction === "rent")} cursor-pointer ${scrolled || !onHome ? "" : "!text-white/90"}`}>
            Rent
          </button>
          {links.slice(1).map((l) => (
            <a
              key={l.label}
              href={`${base}${l.href}`}
              aria-current={active === l.section ? "true" : undefined}
              className={`${linkCls(active === l.section)} ${scrolled || !onHome ? "" : "!text-white/90"}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={agency.phoneHref}
            className={`hidden min-h-11 items-center gap-2 text-sm font-medium xl:flex ${
              scrolled || open || !onHome ? "text-ink" : "text-white"
            }`}
          >
            <Phone className="h-4 w-4 text-brass" aria-hidden />
            {agency.phoneDisplay}
          </a>
          <a
            href={`${base}#list-property`}
            className="hidden min-h-11 items-center bg-ink px-5 text-[13px] font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brass-dark sm:flex"
          >
            List Your Property
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden ${
              scrolled || open || !onHome ? "text-ink" : "text-white"
            }`}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white px-4 pt-2 pb-5 lg:hidden">
          <a href={`${base}#home`} onClick={() => setOpen(false)} className="flex min-h-12 items-center border-b border-line text-sm font-medium tracking-[0.14em] uppercase">
            Home
          </a>
          <button type="button" onClick={() => goTransaction("buy")} className="flex min-h-12 w-full cursor-pointer items-center border-b border-line text-left text-sm font-medium tracking-[0.14em] uppercase">
            Buy
          </button>
          <button type="button" onClick={() => goTransaction("rent")} className="flex min-h-12 w-full cursor-pointer items-center border-b border-line text-left text-sm font-medium tracking-[0.14em] uppercase">
            Rent
          </button>
          {links.slice(1).map((l) => (
            <a
              key={l.label}
              href={`${base}${l.href}`}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center border-b border-line text-sm font-medium tracking-[0.14em] uppercase"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${base}#list-property`}
            onClick={() => setOpen(false)}
            className="mt-4 flex min-h-12 items-center justify-center bg-ink px-5 text-sm font-medium tracking-[0.12em] text-white uppercase"
          >
            List Your Property
          </a>
          <a href={agency.phoneHref} className="mt-3 flex min-h-11 items-center justify-center gap-2 text-sm font-medium">
            <Phone className="h-4 w-4 text-brass-dark" aria-hidden /> {agency.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
