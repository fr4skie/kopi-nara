"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import {
  CATEGORY_LABELS,
  MENU_ITEMS,
  type Language,
  type MenuCategory,
} from "@/data/menu";
import { getWhatsAppUrl } from "@/lib/config";

interface MenuProps {
  lang: Language;
}

const CATEGORIES: MenuCategory[] = [
  "all",
  "coffee",
  "non-coffee",
  "signature",
];

export default function Menu({ lang }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all");

  const filteredItems =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-cream/35 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-editorial text-caramel">
              <span className="h-px w-8 bg-caramel" aria-hidden="true" />
              {SITE_CONTENT.menu.eyebrow[lang]}
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
              {SITE_CONTENT.menu.title[lang]}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/75 sm:text-base">
              {SITE_CONTENT.menu.subtitle[lang]}
            </p>
          </div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-xs font-medium uppercase tracking-refined transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel ${
                    isSelected
                      ? "bg-espresso text-ivory shadow-sm"
                      : "border border-espresso/20 bg-ivory/70 text-espresso/75 hover:border-caramel hover:text-espresso"
                  }`}
                >
                  {CATEGORY_LABELS[category][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product cards grid: 1 col tiny, 2 cols sm/md, 3 cols lg */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredItems.map((item) => {
            const waMessage =
              lang === "id"
                ? `Halo KOPI NARA, saya ingin memesan ${item.name} (${item.priceFormatted}).`
                : `Hello KOPI NARA, I would like to order ${item.name} (${item.priceFormatted}).`;

            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-espresso/8 bg-ivory transition-shadow duration-300 hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-cream/40">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-medium uppercase tracking-refined text-espresso backdrop-blur-sm">
                      {item.tag[lang]}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-lg font-semibold leading-snug text-espresso sm:text-xl">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-sm font-medium text-caramel">
                      {item.priceFormatted}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-espresso/75 sm:text-[13px]">
                    {item.description[lang]}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-espresso/8 pt-4">
                    <span className="text-[10px] font-medium uppercase tracking-editorial text-espresso/50">
                      {CATEGORY_LABELS[item.category][lang]}
                    </span>
                    <a
                      href={getWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-refined text-espresso transition-colors hover:text-caramel focus:outline-none focus-visible:text-caramel"
                    >
                      {SITE_CONTENT.menu.orderItem[lang]}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs text-espresso/55">
          {SITE_CONTENT.menu.disclaimer[lang]}
        </p>
      </div>
    </section>
  );
}
