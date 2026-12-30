import type { Language } from "./menu";

export interface GalleryItem {
  id: string;
  src: string;
  alt: Record<Language, string>;
  caption: Record<Language, string>;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "interior-main",
    src: "/images/gallery/gallery-interior-main.jpg",
    alt: {
      id: "Interior minimalis hangat KOPI NARA dengan bar kayu fluted oak dan meja travertine",
      en: "Warm minimalist interior of KOPI NARA featuring a fluted oak coffee bar and travertine counter",
    },
    caption: {
      id: "Ruang tenang dengan cahaya pagi alami",
      en: "A calm space shaped by natural morning light",
    },
  },
  {
    id: "bar-craft",
    src: "/images/gallery/gallery-bar-craft.jpg",
    alt: {
      id: "Barista menuangkan susu panas membentuk latte art ke cangkir keramik",
      en: "Barista pouring steamed milk to craft latte art into a handmade ceramic cup",
    },
    caption: {
      id: "Diseduh dengan presisi di setiap cangkir",
      en: "Thoughtfully crafted in every single cup",
    },
  },
  {
    id: "table-mood",
    src: "/images/gallery/gallery-table-mood.jpg",
    alt: {
      id: "Secangkir latte hangat bersama buku catatan linen di meja kayu bermandikan sinar matahari",
      en: "Warm latte beside a linen-bound notebook on a sunlit wooden cafe table",
    },
    caption: {
      id: "Momen hening untuk berpikir dan terhubung",
      en: "Quiet moments to pause, think, and connect",
    },
  },
  {
    id: "beans-roast",
    src: "/images/gallery/gallery-beans-roast.jpg",
    alt: {
      id: "Biji kopi panggang segar di samping segelas espresso dengan crema keemasan",
      en: "Freshly roasted specialty coffee beans beside a glass of espresso with golden crema",
    },
    caption: {
      id: "Karakter biji pilihan dan crema seimbang",
      en: "Curated beans and rich, balanced crema",
    },
  },
];

export const SITE_CONTENT = {
  nav: {
    home: { id: "Beranda", en: "Home" },
    about: { id: "Tentang", en: "About" },
    menu: { id: "Menu", en: "Menu" },
    gallery: { id: "Galeri", en: "Gallery" },
    contact: { id: "Kontak", en: "Contact" },
    orderNow: { id: "Pesan Sekarang", en: "Order Now" },
    openMenu: { id: "Buka menu navigasi", en: "Open navigation menu" },
    closeMenu: { id: "Tutup menu navigasi", en: "Close navigation menu" },
  },
  hero: {
    eyebrow: {
      id: "KOPI NARA · Specialty Coffee",
      en: "KOPI NARA · Specialty Coffee",
    },
    headline: {
      id: "Nikmati Setiap Momen.",
      en: "A Moment Worth Savoring.",
    },
    description: {
      id: "Temukan racikan kopi pilihan dan jadikan setiap momen terasa lebih istimewa.",
      en: "Discover thoughtfully crafted coffee and make every moment a little more meaningful.",
    },
    supporting: {
      id: "Setiap cangkir menyimpan cerita.",
      en: "Every cup tells a story.",
    },
    primaryCta: {
      id: "Jelajahi Menu",
      en: "Explore Menu",
    },
    secondaryCta: {
      id: "Pesan via WhatsApp",
      en: "Order Now",
    },
  },
  about: {
    eyebrow: { id: "Filosofi Kami", en: "Our Philosophy" },
    title: {
      id: "Lebih dari sekadar secangkir kopi.",
      en: "More than just a cup of coffee.",
    },
    body: {
      id: "Di KOPI NARA, kami percaya bahwa kopi bukan sekadar minuman. Kopi adalah momen untuk berhenti sejenak, terhubung, dan menikmati hal-hal sederhana. Setiap cangkir disiapkan dengan penuh perhatian untuk memberikan pengalaman yang berkesan.",
      en: "At KOPI NARA, we believe that coffee is more than just a drink. It is a moment to pause, connect, and appreciate the little things. Every cup is thoughtfully prepared to bring you a memorable coffee experience.",
    },
    pillars: [
      {
        title: { id: "Biji Pilihan", en: "Curated Beans" },
        text: {
          id: "Dipilih untuk keseimbangan aroma, tekstur lembut, dan rasa bersih.",
          en: "Selected for balanced aroma, silky texture, and a clean finish.",
        },
      },
      {
        title: { id: "Seduhan Presisi", en: "Thoughtful Craft" },
        text: {
          id: "Setiap ekstraksi diperhatikan suhunya agar karakter kopi tetap utuh.",
          en: "Every extraction is carefully tuned to honor each bean's character.",
        },
      },
      {
        title: { id: "Ruang Hangat", en: "Warm Space" },
        text: {
          id: "Material alami dan cahaya lembut untuk jeda harian yang nyaman.",
          en: "Natural materials and soft light designed for your daily pause.",
        },
      },
    ],
  },
  menu: {
    eyebrow: { id: "Menu Pilihan", en: "Curated Menu" },
    title: {
      id: "Racikan yang dibuat dengan perhatian.",
      en: "Drinks crafted with quiet precision.",
    },
    subtitle: {
      id: "Pilih kategori untuk menemukan teman terbaik untuk momen Anda hari ini.",
      en: "Filter by category to find your favorite companion for today's moment.",
    },
    orderItem: { id: "Pesan", en: "Order" },
    disclaimer: {
      id: "Seluruh nama produk dan harga merupakan data fiktif untuk portofolio IFRATIVE.",
      en: "All product names and prices are fictional demonstration data for IFRATIVE's portfolio.",
    },
  },
  gallery: {
    eyebrow: { id: "Galeri & Suasana", en: "Gallery & Atmosphere" },
    title: {
      id: "Cahaya lembut, aroma kopi, dan ketenangan.",
      en: "Soft light, rich aroma, and quiet warmth.",
    },
    subtitle: {
      id: "Cuplikan interior, proses seduh, dan suasana yang menemani setiap kunjungan Anda.",
      en: "A glimpse into our space, craftsmanship, and the atmosphere behind every visit.",
    },
    closePreview: { id: "Tutup pratinjau", en: "Close preview" },
  },
  contact: {
    eyebrow: { id: "Kunjungi Kami", en: "Visit Us" },
    title: {
      id: "Berhenti sejenak di KOPI NARA.",
      en: "Take a quiet pause at KOPI NARA.",
    },
    subtitle: {
      id: "Singgah langsung ke ruang kami atau hubungi kami via WhatsApp untuk pemesanan cepat.",
      en: "Drop by our cafe or reach out via WhatsApp for quick orders and inquiries.",
    },
    addressLabel: { id: "Alamat", en: "Address" },
    hoursLabel: { id: "Jam Operasional", en: "Opening Hours" },
    whatsappLabel: { id: "WhatsApp", en: "WhatsApp" },
    instagramLabel: { id: "Instagram", en: "Instagram" },
    mapsCta: { id: "Buka Google Maps", en: "Open Google Maps" },
    whatsappCta: { id: "Hubungi via WhatsApp", en: "Chat on WhatsApp" },
    portfolioNote: {
      id: "Catatan Portofolio: Alamat, nomor WhatsApp, tautan Instagram, dan Google Maps di halaman ini menggunakan placeholder fiktif untuk demonstrasi proyek IFRATIVE.",
      en: "Portfolio Note: Address, WhatsApp number, Instagram link, and Google Maps URL on this page are fictional placeholders for IFRATIVE's portfolio showcase.",
    },
  },
  footer: {
    tagline: {
      id: "Nikmati Setiap Momen · A Moment Worth Savoring.",
      en: "A Moment Worth Savoring · Every cup tells a story.",
    },
    navigationTitle: { id: "Navigasi", en: "Navigation" },
    connectTitle: { id: "Terhubung", en: "Connect" },
    copyright: {
      id: "KOPI NARA. Proyek Portofolio Fiktif oleh IFRATIVE.",
      en: "KOPI NARA. Fictional Portfolio Project by IFRATIVE.",
    },
  },
} as const;
