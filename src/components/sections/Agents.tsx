"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { agents, type Agent } from "@/data/agents";
import { properties } from "@/data/properties";
import { formatPrice } from "@/lib/format";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Dialog } from "@/components/ui/Dialog";

export function Agents() {
  const [selected, setSelected] = useState<Agent | null>(null);
  const listings = selected
    ? properties.filter((p) => p.agentId === selected.id)
    : [];

  return (
    <section id="agents" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Agents"
            title="Meet your consultants"
            intro="Fictional demonstration profiles — sample agents created for this concept website."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent, i) => (
            <Reveal key={agent.id} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col border border-line bg-white transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgba(23,23,23,0.3)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={agent.photo}
                    alt={agent.photoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-brass-dark uppercase">
                    Demo profile
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-medium text-ink">{agent.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-brass-dark">{agent.position}</p>
                  <p className="mt-1 text-sm text-muted">{agent.specialization}</p>
                  <p className="mt-3 flex items-center gap-2 text-sm text-ink/80">
                    <Phone className="h-4 w-4 text-brass-dark" aria-hidden /> {agent.phone}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm break-all text-ink/80">
                    <Mail className="h-4 w-4 shrink-0 text-brass-dark" aria-hidden /> {agent.email}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelected(agent)}
                    aria-label={`View profile of ${agent.name}`}
                    className="mt-auto flex min-h-11 cursor-pointer items-center gap-1.5 pt-4 text-sm font-semibold text-ink transition-colors hover:text-brass-dark"
                  >
                    View Profile
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onClose={() => setSelected(null)}
        labelledBy="agent-profile-title"
      >
        {selected ? (
          <div>
            <div className="relative aspect-[16/8] overflow-hidden">
              <Image
                src={selected.photo}
                alt={selected.photoAlt}
                fill
                sizes="672px"
                className="object-cover object-top"
              />
              <span className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-brass-dark uppercase">
                Fictional demo profile
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 id="agent-profile-title" className="font-display text-3xl font-medium text-ink">
                {selected.name}
              </h3>
              <p className="mt-1 font-medium text-brass-dark">
                {selected.position} · {selected.specialization}
              </p>
              <p className="mt-4 leading-relaxed text-ink/85">{selected.bio}</p>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a
                  href={`tel:${selected.phone.replace(/\s/g, "")}`}
                  className="flex min-h-11 items-center gap-2 font-medium text-ink hover:text-brass-dark"
                >
                  <Phone className="h-4 w-4 text-brass-dark" aria-hidden /> {selected.phone}
                </a>
                <a
                  href={`mailto:${selected.email}`}
                  className="flex min-h-11 items-center gap-2 font-medium break-all text-ink hover:text-brass-dark"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brass-dark" aria-hidden /> {selected.email}
                </a>
              </p>
              <h4 className="mt-6 border-t border-line pt-5 text-xs font-semibold tracking-[0.2em] text-muted uppercase">
                Demonstration listings with {selected.name.split(" ")[0]}
              </h4>
              <ul className="mt-3 divide-y divide-line">
                {listings.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/properties/${p.slug}`}
                      className="flex min-h-12 flex-wrap items-center justify-between gap-2 py-2 text-[15px] transition-colors hover:text-brass-dark"
                    >
                      <span className="font-medium text-ink">
                        {p.title}
                        <span className="block text-sm font-normal text-muted">{p.location}</span>
                      </span>
                      <span className="font-display text-lg font-semibold text-brass-dark">
                        {formatPrice(p)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </Dialog>
    </section>
  );
}
