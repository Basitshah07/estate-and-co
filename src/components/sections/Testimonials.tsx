import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StarRating } from "@/components/ui/StarRating";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Client Stories"
            title="What our clients say"
            intro="Demonstration testimonials written for this concept website — they are not genuine client feedback."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90} className="h-full">
              <figure className="flex h-full flex-col border border-line bg-white p-7">
                <Quote className="h-7 w-7 fill-brass/20 text-brass" aria-hidden />
                <div className="mt-4">
                  <StarRating rating={t.rating} />
                </div>
                <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed text-ink italic">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{t.experience}</p>
                  <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-brass-dark uppercase">
                    Demo testimonial
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
