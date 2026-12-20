"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions"
            intro="Everything about visits, listing your home and how this demonstration works."
          />
          <a
            href="#contact"
            className="mt-8 inline-flex min-h-12 items-center border border-ink px-7 text-sm font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-white"
          >
            Ask Us Anything
          </a>
        </Reveal>
        <Reveal delay={120}>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="font-display text-lg font-medium text-ink sm:text-xl">
                        {item.q}
                      </span>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-brass-dark">
                        {isOpen ? (
                          <Minus className="h-5 w-5" aria-hidden />
                        ) : (
                          <Plus className="h-5 w-5" aria-hidden />
                        )}
                      </span>
                    </button>
                  </h3>
                  {isOpen ? (
                    <div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-button-${i}`}
                      className="pr-4 pb-6 text-[15px] leading-relaxed text-muted sm:pr-14"
                    >
                      {item.a}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
