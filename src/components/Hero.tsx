import Image from "next/image";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import type { Language } from "@/data/menu";
import { getWhatsAppUrl } from "@/lib/config";

interface HeroProps {
  lang: Language;
}

export default function Hero({ lang }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center pt-20 overflow-hidden bg-cream/30"
    >
      {/* Background editorial photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-coffee.jpg"
          alt="KOPI NARA specialty latte art served in handcrafted ceramic cup on sunlit travertine table"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center"
        />
        {/* Subtle editorial scrim for crisp typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/80 to-ivory/15 md:from-ivory/95 md:via-ivory/70 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-editorial text-caramel">
            <span className="h-px w-8 bg-caramel" aria-hidden="true" />
            {SITE_CONTENT.hero.eyebrow[lang]}
          </p>

          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            {SITE_CONTENT.hero.headline[lang]}
          </h1>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-espresso/80 sm:text-base">
            {SITE_CONTENT.hero.description[lang]}
          </p>

          <p className="mt-3 font-serif text-sm italic text-caramel sm:text-base">
            “{SITE_CONTENT.hero.supporting[lang]}”
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-xs font-medium uppercase tracking-refined text-ivory transition-colors hover:bg-caramel focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              {SITE_CONTENT.hero.primaryCta[lang]}
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-espresso/30 bg-ivory/75 px-7 py-3.5 text-xs font-medium uppercase tracking-refined text-espresso backdrop-blur-sm transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {SITE_CONTENT.hero.secondaryCta[lang]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
