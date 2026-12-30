"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu as MenuIcon, X } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";
import type { Language } from "@/data/menu";
import { getWhatsAppUrl } from "@/lib/config";
import LanguageSwitcher from "./LanguageSwitcher";

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Navbar({ lang, onLanguageChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: SITE_CONTENT.nav.home[lang] },
    { href: "#about", label: SITE_CONTENT.nav.about[lang] },
    { href: "#menu", label: SITE_CONTENT.nav.menu[lang] },
    { href: "#gallery", label: SITE_CONTENT.nav.gallery[lang] },
    { href: "#contact", label: SITE_CONTENT.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-espresso/10 bg-ivory/95 backdrop-blur-md shadow-sm"
          : "bg-ivory/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded"
          aria-label="KOPI NARA Home"
        >
          <Image
            src="/images/branding/logo-horizontal.svg"
            alt="KOPI NARA"
            width={185}
            height={37}
            className="h-9 w-auto sm:h-10"
            priority
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-refined text-espresso/80 transition-colors hover:text-caramel focus:outline-none focus-visible:text-caramel"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher lang={lang} onChange={onLanguageChange} />
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-espresso px-5 py-2.5 text-xs font-medium uppercase tracking-refined text-ivory transition-colors hover:bg-caramel focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            {SITE_CONTENT.nav.orderNow[lang]}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher lang={lang} onChange={onLanguageChange} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? SITE_CONTENT.nav.closeMenu[lang]
                : SITE_CONTENT.nav.openMenu[lang]
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/15 text-espresso transition-colors hover:border-caramel hover:text-caramel focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-espresso/10 bg-ivory px-6 pb-8 pt-6 lg:hidden"
        >
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-serif text-xl text-espresso transition-colors hover:text-caramel"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-espresso px-6 py-3.5 text-xs font-medium uppercase tracking-refined text-ivory transition-colors hover:bg-caramel"
          >
            {SITE_CONTENT.nav.orderNow[lang]}
          </a>
        </nav>
      )}
    </header>
  );
}
