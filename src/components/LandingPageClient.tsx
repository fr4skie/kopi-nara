"use client";

import { useEffect, useState } from "react";
import type { Language } from "@/data/menu";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About";
import Menu from "./Menu";
import Gallery from "./Gallery";
import Contact from "./Contact";
import Footer from "./Footer";

export default function LandingPageClient() {
  // Bahasa Indonesia menjadi default sesuai spesifikasi proyek
  const [lang, setLang] = useState<Language>("id");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar lang={lang} onLanguageChange={setLang} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Menu lang={lang} />
        <Gallery lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
