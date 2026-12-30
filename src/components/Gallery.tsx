"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { GALLERY_ITEMS, SITE_CONTENT, type GalleryItem } from "@/data/content";
import type { Language } from "@/data/menu";

interface GalleryProps {
  lang: Language;
}

export default function Gallery({ lang }: GalleryProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="gallery" className="bg-ivory py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-editorial text-caramel">
            <span className="h-px w-8 bg-caramel" aria-hidden="true" />
            {SITE_CONTENT.gallery.eyebrow[lang]}
            <span className="h-px w-8 bg-caramel" aria-hidden="true" />
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
            {SITE_CONTENT.gallery.title[lang]}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-espresso/75 sm:text-base">
            {SITE_CONTENT.gallery.subtitle[lang]}
          </p>
        </div>

        {/* Clean 2x2 editorial gallery grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative overflow-hidden rounded-2xl bg-cream/40 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt[lang]}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-espresso/65 via-espresso/20 to-transparent"
                />
              </div>
              <p className="absolute bottom-4 left-5 right-5 font-serif text-base text-ivory sm:text-lg">
                {item.caption[lang]}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible lightbox modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt[lang]}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label={SITE_CONTENT.gallery.closePreview[lang]}
              className="absolute right-3.5 top-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-espresso/80 text-ivory transition-colors hover:bg-caramel focus:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-espresso/10">
              <Image
                src={selected.src}
                alt={selected.alt[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
            <div className="px-6 py-4">
              <p className="font-serif text-lg text-espresso">
                {selected.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
