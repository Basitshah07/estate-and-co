import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { agency } from "@/data/content";
import { SearchProvider } from "@/components/property/SearchContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain at deployment (Phase I).
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${agency.name} | ${agency.tagline}`,
  description: agency.description,
  openGraph: {
    title: `${agency.name} | ${agency.tagline}`,
    description: agency.description,
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1600,
        height: 1067,
        alt: "Modern luxury villa with a private pool in warm evening light",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <SearchProvider>{children}</SearchProvider>
      </body>
    </html>
  );
}
