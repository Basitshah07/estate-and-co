"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { agency, categories, type Category } from "@/data/content";
import { properties } from "@/data/properties";
import { emptyFilters } from "@/lib/filtering";
import {
  scrollToProperties,
  useSearch,
} from "@/components/property/SearchContext";
import { SocialIcons } from "@/components/ui/SocialIcons";

const nav = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
  { label: "Agents", href: "#agents" },
  { label: "Make an Inquiry", href: "#inquiry" },
  { label: "List Your Property", href: "#list-property" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const { setFilters } = useSearch();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  const base = onHome ? "" : "/";

  const goCategory = (category: Category) => {
    setFilters({
      ...emptyFilters,
      type: category.preset.type ?? "all",
      transaction: category.preset.transaction ?? "all",
    });
    if (onHome) scrollToProperties();
    else router.push("/#properties");
  };

  const linkCls =
    "flex min-h-11 min-w-11 items-center text-sm text-white/70 transition-colors hover:text-brass";

  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.08em]">
              ESTATE <span className="text-brass">&amp;</span> CO.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              {agency.description} All {properties.length} listings, agents, prices and
              testimonials on this site are fictional demonstration content.
            </p>
            <div className="mt-6">
              <SocialIcons dark />
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold tracking-[0.24em] text-brass uppercase">
              Explore
            </h3>
            <ul className="mt-4">
              {nav.map((item) => (
                <li key={item.label}>
                  <a href={`${base}${item.href}`} className={linkCls}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-brass uppercase">
              Property Categories
            </h3>
            <ul className="mt-4">
              {categories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => goCategory(category)}
                    className={`${linkCls} cursor-pointer`}
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.24em] text-brass uppercase">
              Contact
            </h3>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brass" aria-hidden />
              {agency.address}
            </p>
            <p className="mt-1">
              <a href={agency.phoneHref} className="flex min-h-11 items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-brass">
                <Phone className="h-4.5 w-4.5 shrink-0 text-brass" aria-hidden />
                {agency.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${agency.email}`} className="flex min-h-11 items-center gap-2.5 text-sm break-all text-white/70 transition-colors hover:text-brass">
                <Mail className="h-4.5 w-4.5 shrink-0 text-brass" aria-hidden />
                {agency.email}
              </a>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Mon–Sat 9:00 AM – 7:00 PM
              <br />
              Sun 11:00 AM – 5:00 PM
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} ESTATE &amp; CO. — demonstration website. No
            property shown is available for sale or rent.
          </p>
          <p className="flex gap-2">
            <Link href="/privacy" className="flex min-h-11 items-center px-2 transition-colors hover:text-brass">
              Privacy Policy
            </Link>
            <Link href="/terms" className="flex min-h-11 items-center px-2 transition-colors hover:text-brass">
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
