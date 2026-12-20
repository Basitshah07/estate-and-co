import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-[4.5rem]">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.28em] text-brass-dark uppercase">
            <span aria-hidden className="h-px w-10 bg-brass" />
            ESTATE &amp; CO. · Demonstration Website
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 leading-relaxed text-muted">{intro}</p>
          <div className="mt-10 space-y-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-ink [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-ink/85">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
