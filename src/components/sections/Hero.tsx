import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { PropertySearch } from "@/components/property/PropertySearch";

export function Hero() {
  return (
    <section id="home" className="relative">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-night">
        <Image
          src="/images/hero.jpg"
          alt="Modern luxury villa with a private pool in warm evening light"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/15"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/55 to-transparent"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-36 pb-56 sm:px-6 sm:pb-60 lg:px-8">
          <p className="hero-rise flex items-center gap-3 text-xs font-semibold tracking-[0.32em] text-white/85 uppercase">
            <span aria-hidden className="h-px w-12 bg-brass" />
            Islamabad · Rawalpindi
          </p>
          <h1 className="hero-rise hero-rise-1 mt-6 max-w-3xl font-display text-5xl leading-[1.04] font-medium text-balance text-white sm:text-6xl lg:text-7xl">
            Find a Place to <span className="text-brass italic">Call Home.</span>
          </h1>
          <p className="hero-rise hero-rise-2 mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Discover properties that match your lifestyle, ambitions and future.
          </p>
          <div className="hero-rise hero-rise-3 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#properties"
              className="flex min-h-12 items-center gap-2 bg-white px-7 text-sm font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:bg-brass hover:text-white"
            >
              Explore Properties
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <p className="text-sm text-white/75">
              Demonstration listings — fictional properties for concept purposes.
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-44 max-w-6xl px-4 sm:-mt-48 sm:px-6 lg:px-8">
        <PropertySearch />
      </div>
    </section>
  );
}
