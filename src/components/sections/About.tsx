import Image from "next/image";
import { BadgeCheck, Handshake, HeartHandshake, MessagesSquare } from "lucide-react";
import { whyChooseUs } from "@/data/content";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const whyIcons = [BadgeCheck, Handshake, MessagesSquare, HeartHandshake];

export function About() {
  return (
    <section id="about" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/team.jpg"
                alt="The ESTATE & CO. demonstration team collaborating in a bright office"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 -z-0 hidden h-full w-full border border-brass/60 sm:block"
            />
            <p className="relative mt-4 text-xs tracking-[0.14em] text-muted uppercase">
              Demonstration team photograph
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <SectionHeading
            eyebrow="About the Agency"
            title="A calmer way to buy, sell and rent"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/85">
            <p>
              ESTATE &amp; CO. was imagined for one simple reason: finding a home in
              Islamabad and Rawalpindi should feel considered, not chaotic. We curate a
              short list of homes that genuinely fit your life, then guide you through
              viewings, negotiation and paperwork with complete transparency.
            </p>
            <p>
              <strong className="font-semibold text-ink">Our mission</strong> is to match
              people with places they will love living in — and to make every price,
              document and deadline clear before you sign anything.
            </p>
            <p>
              <strong className="font-semibold text-ink">Our philosophy</strong> is
              fewer, better listings; honest advice even when it means waiting; and one
              dedicated consultant who knows your search by heart.
            </p>
          </div>
          <a
            href="#agents"
            className="mt-8 inline-flex min-h-12 items-center bg-ink px-7 text-sm font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-brass-dark"
          >
            Meet the Team
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-night py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Why Choose Us"
            title="Service values we hold ourselves to"
            intro="These are the proposed service values for the ESTATE & CO. demo brand — a statement of intent, not verified certifications."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = whyIcons[i];
            return (
              <Reveal key={item.title} delay={i * 90} className="h-full">
                <article className="group h-full bg-night p-7 transition-colors duration-300 hover:bg-[#201d19]">
                  <span className="flex h-12 w-12 items-center justify-center border border-brass/60 text-brass transition-colors group-hover:bg-brass group-hover:text-night">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.24em] text-brass">
                    0{i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
