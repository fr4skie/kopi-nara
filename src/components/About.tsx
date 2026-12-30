import Image from "next/image";
import { Coffee, Sparkles, Sun } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import type { Language } from "@/data/menu";

interface AboutProps {
  lang: Language;
}

const PILLAR_ICONS = [Coffee, Sparkles, Sun];

export default function About({ lang }: AboutProps) {
  return (
    <section id="about" className="bg-ivory py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial photography column */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-cream/40 shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/gallery/gallery-bar-craft.jpg"
                  alt="KOPI NARA barista pouring steamed milk into a handcrafted ceramic cup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Story & philosophy column */}
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-editorial text-caramel">
              <span className="h-px w-8 bg-caramel" aria-hidden="true" />
              {SITE_CONTENT.about.eyebrow[lang]}
            </p>

            <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl lg:text-[2.65rem]">
              {SITE_CONTENT.about.title[lang]}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-loose text-espresso/80 sm:text-base">
              {SITE_CONTENT.about.body[lang]}
            </p>

            <div className="mt-10 grid gap-6 border-t border-espresso/10 pt-8 sm:grid-cols-3">
              {SITE_CONTENT.about.pillars.map((pillar, index) => {
                const Icon = PILLAR_ICONS[index];
                return (
                  <div key={pillar.title.en} className="space-y-2">
                    <Icon
                      className="h-5 w-5 text-caramel"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <h3 className="font-serif text-lg font-medium text-espresso">
                      {pillar.title[lang]}
                    </h3>
                    <p className="text-xs leading-relaxed text-espresso/70 sm:text-[13px]">
                      {pillar.text[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
