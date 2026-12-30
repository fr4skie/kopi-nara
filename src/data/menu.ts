export type Language = "id" | "en";

export type MenuCategory = "all" | "coffee" | "non-coffee" | "signature";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "all">;
  price: number;
  priceFormatted: string;
  image: string;
  description: {
    id: string;
    en: string;
  };
  tag?: {
    id: string;
    en: string;
  };
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "nara-signature-latte",
    name: "Nara Signature Latte",
    category: "coffee",
    price: 32000,
    priceFormatted: "Rp32.000",
    image: "/images/menu/nara-signature-latte.jpg",
    tag: { id: "Favorit", en: "Favorite" },
    description: {
      id: "Espresso ganda lembut berpadu susu segar pilihan dan sentuhan aroma karamel ringan.",
      en: "Smooth double espresso blended with steamed fresh milk and a gentle hint of caramel.",
    },
  },
  {
    id: "classic-americano",
    name: "Classic Americano",
    category: "coffee",
    price: 25000,
    priceFormatted: "Rp25.000",
    image: "/images/menu/classic-americano.jpg",
    description: {
      id: "Ekstraksi espresso murni dengan karakter bersih, seimbang, dan akhir rasa cokelat panggang.",
      en: "Pure espresso extraction with a clean, balanced body and subtle roasted cocoa finish.",
    },
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    category: "coffee",
    price: 35000,
    priceFormatted: "Rp35.000",
    image: "/images/menu/caramel-macchiato.jpg",
    description: {
      id: "Lapisan susu dingin, sirup vanila halus, espresso pekat, dan saus karamel keemasan.",
      en: "Layered cold milk, subtle vanilla, rich espresso shot, and golden caramel drizzle.",
    },
  },
  {
    id: "spanish-latte",
    name: "Spanish Latte",
    category: "coffee",
    price: 33000,
    priceFormatted: "Rp33.000",
    image: "/images/menu/spanish-latte.jpg",
    description: {
      id: "Perpaduan espresso klasik dan susu creamy dengan rasa manis lembut yang menenangkan.",
      en: "Classic espresso balanced with velvety sweet milk for a rich, comforting cup.",
    },
  },
  {
    id: "matcha-cloud",
    name: "Matcha Cloud",
    category: "non-coffee",
    price: 34000,
    priceFormatted: "Rp34.000",
    image: "/images/menu/matcha-cloud.jpg",
    tag: { id: "Pilihan Non-Kopi", en: "Non-Coffee Pick" },
    description: {
      id: "Matcha hijau lembut dalam foam creamy di atas susu segar dingin yang ringan.",
      en: "Velvety ceremonial-style matcha cloud foam layered delicately over chilled milk.",
    },
  },
  {
    id: "chocolate-velvet",
    name: "Chocolate Velvet",
    category: "non-coffee",
    price: 32000,
    priceFormatted: "Rp32.000",
    image: "/images/menu/chocolate-velvet.jpg",
    description: {
      id: "Dark cokelat pekat dengan microfoam halus dan taburan bubuk kakao hangat.",
      en: "Rich dark chocolate finished with silky microfoam and a light cocoa dusting.",
    },
  },
  {
    id: "vanilla-milk",
    name: "Vanilla Milk",
    category: "non-coffee",
    price: 28000,
    priceFormatted: "Rp28.000",
    image: "/images/menu/vanilla-milk.jpg",
    description: {
      id: "Susu segar dingin dengan ekstrak biji vanila asli yang aromatik dan menenangkan.",
      en: "Chilled fresh milk infused with real vanilla bean specks for a calm, creamy sip.",
    },
  },
  {
    id: "nara-cream-brew",
    name: "Nara Cream Brew",
    category: "signature",
    price: 38000,
    priceFormatted: "Rp38.000",
    image: "/images/menu/nara-cream-brew.jpg",
    tag: { id: "Signature", en: "Signature" },
    description: {
      id: "Cold brew racikan khusus KOPI NARA dengan lapisan sweet cream tebal yang lembut.",
      en: "KOPI NARA's slow-steeped cold brew crowned with thick, velvety sweet cream foam.",
    },
  },
  {
    id: "brown-sugar-espresso",
    name: "Brown Sugar Espresso",
    category: "signature",
    price: 35000,
    priceFormatted: "Rp35.000",
    image: "/images/menu/brown-sugar-espresso.jpg",
    tag: { id: "Best Seller", en: "Best Seller" },
    description: {
      id: "Shaken espresso dingin dengan gula aren karamel, susu segar, dan busa crema kaya.",
      en: "Chilled shaken espresso swirled with caramelized brown sugar, fresh milk, and rich crema.",
    },
  },
];

export const CATEGORY_LABELS: Record<MenuCategory, Record<Language, string>> = {
  all: { id: "Semua", en: "All" },
  coffee: { id: "Coffee", en: "Coffee" },
  "non-coffee": { id: "Non-Coffee", en: "Non-Coffee" },
  signature: { id: "Signature", en: "Signature" },
};
