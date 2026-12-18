import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { siteConfig } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    template: `%s | ${siteConfig.nameUpper}`,
  },
  description: siteConfig.description,
  openGraph: {
    siteName: siteConfig.nameUpper,
    type: "website",
    locale: "en_IN",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.nameUpper,
  telephone: siteConfig.contact.phones.map((p) => p.display),
  email: siteConfig.contact.email,
  openingHours: "Mo-Sa 09:30-18:30",
  areaServed: [
    {
      "@type": "City",
      name: "Mysore",
    },
    {
      "@type": "City",
      name: "Mandya",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <JsonLd data={localBusinessJsonLd} />
        <Header />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
