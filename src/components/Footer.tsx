import Image from "next/image";
import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import type { Language } from "@/data/menu";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/config";

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const navLinks = [
    { href: "#home", label: SITE_CONTENT.nav.home[lang] },
    { href: "#about", label: SITE_CONTENT.nav.about[lang] },
    { href: "#menu", label: SITE_CONTENT.nav.menu[lang] },
    { href: "#gallery", label: SITE_CONTENT.nav.gallery[lang] },
    { href: "#contact", label: SITE_CONTENT.nav.contact[lang] },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="KOPI NARA Home">
              <Image
                src="/images/branding/logo-horizontal-light.svg"
                alt="KOPI NARA"
                width={195}
                height={39}
                className="h-10 w-auto"
              />
            </a>
            <p className="mt-5 max-w-xs text-xs leading-relaxed text-cream/75">
              {SITE_CONTENT.footer.tagline[lang]}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-editorial text-caramel">
              {SITE_CONTENT.footer.navigationTitle[lang]}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-cream/80 transition-colors hover:text-caramel"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Connect */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-editorial text-caramel">
              {SITE_CONTENT.footer.connectTitle[lang]}
            </h3>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-caramel hover:bg-caramel hover:text-ivory"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-caramel hover:bg-caramel hover:text-ivory"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/85 transition-colors hover:border-caramel hover:bg-caramel hover:text-ivory"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream/15 pt-7 text-[11px] text-cream/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONTENT.footer.copyright[lang]}
          </p>
          <p className="tracking-refined uppercase text-caramel/90">
            Crafted by {SITE_CONFIG.portfolioOwner}
          </p>
        </div>
      </div>
    </footer>
  );
}
