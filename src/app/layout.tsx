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

const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    template: `%s | ${siteConfig.nameUpper}`,
  },
  description: siteConfig.description,
  robots: {
    index: allowIndexing,
    follow: allowIndexing,
  },
  openGraph: {
    siteName: siteConfig.nameUpper,
    type: "website",
    locale: "en_IN",
    title: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.nameUpper} | Real Estate & Construction in Mysore & Mandya`,
    description: siteConfig.description,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: siteConfig.nameUpper,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/brand/arch-sthira-lockup-dark.png`,
  image: `${siteConfig.siteUrl}/opengraph-image`,
  telephone: siteConfig.contact.phones.map((p) => p.display.replace(/\s+/g, "")),
  email: siteConfig.contact.email,
  openingHours: "Mo-Sa 09:30-18:30",
  areaServed: ["Mysuru", "Mandya"],
  ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
  ...(siteConfig.contact.address
    ? {
        address: {
          "@type": "PostalAddress",
          ...siteConfig.contact.address,
        },
      }
    : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-gold focus:text-forest-dark focus:font-medium focus:rounded-xs focus:outline-2 focus:outline-offset-2 focus:outline-ivory"
        >
          Skip to content
        </a>
        <JsonLd data={localBusinessJsonLd} />
        <Header />
        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
