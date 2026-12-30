"use client";

import type { Language } from "@/data/menu";

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: "light" | "dark";
}

export default function LanguageSwitcher({
  lang,
  onChange,
  variant = "light",
}: LanguageSwitcherProps) {
  const borderClass =
    variant === "light" ? "border-espresso/20" : "border-cream/30";

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border ${borderClass} p-0.5 text-[11px] font-medium tracking-refined`}
    >
      {(["id", "en"] as const).map((code) => {
        const isActive = lang === code;
        const activeClass =
          variant === "light"
            ? "bg-espresso text-ivory"
            : "bg-cream text-espresso";
        const inactiveClass =
          variant === "light"
            ? "text-espresso/70 hover:text-espresso"
            : "text-cream/70 hover:text-cream";

        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={isActive}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-caramel ${
              isActive ? activeClass : inactiveClass
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
