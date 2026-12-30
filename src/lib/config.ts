/**
 * Centralized business & integration placeholders for KOPI NARA.
 * NOTE: All values below are fictional portfolio placeholders.
 * Replace them with real business details before launching in production.
 */
export const SITE_CONFIG = {
  brandName: "KOPI NARA",
  tagline: "A Moment Worth Savoring.",
  supportingMessage: "Every cup tells a story.",
  portfolioOwner: "IFRATIVE",

  // Configurable contact & social placeholders
  whatsappNumber: "6281200000000", // Format internasional tanpa '+' atau spasi (placeholder)
  instagramHandle: "@kopinara.id",
  instagramUrl: "https://instagram.com/kopinara.placeholder",
  googleMapsUrl: "https://maps.google.com/?q=Jakarta,+Indonesia",
  email: "hello@kopinara.example",

  // Placeholder location & opening hours
  address: {
    id: "Jl. Senja No. 18, Kemang, Jakarta Selatan (Alamat Fiktif Portofolio)",
    en: "18 Senja Street, Kemang, South Jakarta (Fictional Portfolio Address)",
  },
  hours: {
    id: "Senin – Minggu · 08.00 – 22.00 WIB",
    en: "Monday – Sunday · 08:00 AM – 10:00 PM WIB",
  },
  siteUrl: "https://kopi-nara.vercel.app",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Halo KOPI NARA, saya ingin memesan kopi / menanyakan informasi menu.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
