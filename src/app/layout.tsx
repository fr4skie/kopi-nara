import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: "KOPI NARA — A Moment Worth Savoring | Specialty Coffee",
  description:
    "Temukan racikan kopi pilihan di KOPI NARA. Website coffee shop specialty premium (proyek portofolio fiktif oleh IFRATIVE).",
  keywords: [
    "KOPI NARA",
    "specialty coffee",
    "coffee shop",
    "kopi susu",
    "IFRATIVE",
    "landing page",
  ],
  icons: {
    icon: "/icons/favicon.svg",
  },
  openGraph: {
    title: "KOPI NARA — A Moment Worth Savoring",
    description:
      "Discover thoughtfully crafted coffee and make every moment a little more meaningful. (Fictional portfolio project by IFRATIVE.)",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    images: [
      {
        url: "/images/social/og-image.jpg",
        width: 1344,
        height: 756,
        alt: "KOPI NARA specialty latte art on sunlit travertine table",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOPI NARA — A Moment Worth Savoring",
    description:
      "Temukan racikan kopi pilihan dan jadikan setiap momen terasa lebih istimewa.",
    images: ["/images/social/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="font-sans bg-ivory text-espresso antialiased">
        {children}
      </body>
    </html>
  );
}
