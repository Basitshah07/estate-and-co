"use client";

import Link from "next/link";
import { useSearch } from "@/components/property/SearchContext";

export function EnquireButton({ slug }: { slug: string }) {
  const { setInquiryProperty } = useSearch();
  return (
    <Link
      href={`/?property=${slug}#inquiry`}
      onClick={() => setInquiryProperty(slug)}
      className="mt-5 flex min-h-12 items-center justify-center bg-ink px-6 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
    >
      Enquire About This Property
    </Link>
  );
}
