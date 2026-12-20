"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { PropertyImage } from "@/data/properties";
import { useModalBehaviour } from "@/components/ui/Dialog";

export function PropertyGallery({
  images,
  title,
}: {
  images: PropertyImage[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setLightbox(false), []);
  useModalBehaviour(lightbox, close, panelRef);

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightbox, step]);

  const current = images[index];
  const arrowCls =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/95 text-ink shadow transition-colors hover:bg-brass-dark hover:text-white";

  return (
    <div>
      <div className="group relative aspect-[16/10] overflow-hidden bg-mist">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 800px"
          className="object-cover"
        />
        <span className="absolute top-3 left-3 bg-ink/85 px-2.5 py-1 text-xs font-semibold tracking-[0.14em] text-white">
          {index + 1} / {images.length}
        </span>
        <div className="absolute inset-y-0 left-3 flex items-center">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={arrowCls}>
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <div className="absolute inset-y-0 right-3 flex items-center">
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={arrowCls}>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setLightbox(true)}
          aria-label={`Open ${title} photo ${index + 1} in full screen viewer`}
          className="absolute right-3 bottom-3 flex min-h-11 cursor-pointer items-center gap-2 bg-ink/85 px-4 text-sm font-semibold text-white transition-colors hover:bg-brass-dark"
        >
          <Expand className="h-4 w-4" aria-hidden /> View larger
        </button>
      </div>

      <ul className="mt-3 grid grid-cols-4 gap-3" aria-label={`${title} photo thumbnails`}>
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}: ${img.alt}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-2 transition-opacity ${
                i === index ? "border-brass-dark" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="200px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr-only">
        Photo {index + 1} of {images.length}: {current.alt}
      </p>

      {lightbox ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4 sm:p-10"
          onClick={close}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} photo viewer`}
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] max-h-[78vh] w-full">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <p className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-white/85">
              <span>{current.alt}</span>
              <span className="font-semibold tracking-[0.14em]">
                {index + 1} / {images.length}
              </span>
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute -top-2 right-0 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brass-dark sm:-top-12"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <div className="absolute inset-y-0 left-0 flex items-center">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={arrowCls}>
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center">
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className={arrowCls}>
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
