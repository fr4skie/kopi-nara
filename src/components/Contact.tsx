import { Clock, Instagram, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import type { Language } from "@/data/menu";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/config";

interface ContactProps {
  lang: Language;
}

export default function Contact({ lang }: ContactProps) {
  return (
    <section id="contact" className="bg-cream/40 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Contact intro & CTAs */}
          <div className="lg:col-span-5">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-editorial text-caramel">
              <span className="h-px w-8 bg-caramel" aria-hidden="true" />
              {SITE_CONTENT.contact.eyebrow[lang]}
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
              {SITE_CONTENT.contact.title[lang]}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso/75 sm:text-base">
              {SITE_CONTENT.contact.subtitle[lang]}
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-xs font-medium uppercase tracking-refined text-ivory transition-colors hover:bg-caramel focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {SITE_CONTENT.contact.whatsappCta[lang]}
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/25 bg-ivory px-6 py-3.5 text-xs font-medium uppercase tracking-refined text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {SITE_CONTENT.contact.mapsCta[lang]}
              </a>
            </div>
          </div>

          {/* Info card grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-espresso/10 bg-ivory p-6">
              <MapPin
                className="h-5 w-5 text-caramel"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-lg font-medium text-espresso">
                {SITE_CONTENT.contact.addressLabel[lang]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-espresso/75 sm:text-[13px]">
                {SITE_CONFIG.address[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-espresso/10 bg-ivory p-6">
              <Clock
                className="h-5 w-5 text-caramel"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-lg font-medium text-espresso">
                {SITE_CONTENT.contact.hoursLabel[lang]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-espresso/75 sm:text-[13px]">
                {SITE_CONFIG.hours[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-espresso/10 bg-ivory p-6">
              <MessageCircle
                className="h-5 w-5 text-caramel"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-lg font-medium text-espresso">
                {SITE_CONTENT.contact.whatsappLabel[lang]}
              </h3>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-xs text-espresso/75 transition-colors hover:text-caramel sm:text-[13px]"
              >
                +{SITE_CONFIG.whatsappNumber}
              </a>
            </div>

            <div className="rounded-2xl border border-espresso/10 bg-ivory p-6">
              <Instagram
                className="h-5 w-5 text-caramel"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-lg font-medium text-espresso">
                {SITE_CONTENT.contact.instagramLabel[lang]}
              </h3>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-xs text-espresso/75 transition-colors hover:text-caramel sm:text-[13px]"
              >
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>

            <p className="sm:col-span-2 rounded-xl border border-caramel/25 bg-ivory/70 px-4 py-3 text-[11px] leading-relaxed text-espresso/65">
              {SITE_CONTENT.contact.portfolioNote[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
