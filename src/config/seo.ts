import type { Metadata } from "next";
import { siteConfig } from "./site";

export const seoDefaults = {
  title: "Boga Loka | Mitra Kebutuhan Operasional Bisnis Kuliner",
  description:
    "Boga Loka membantu bisnis F&B memenuhi kebutuhan operasional melalui bahan baku, peralatan, perlengkapan usaha, dan software bisnis untuk mendukung perkembangan bisnis kuliner.",
  keywords: [
    "mitra bisnis kuliner",
    "supplier kebutuhan restoran",
    "bahan baku usaha makanan dan minuman",
    "peralatan usaha kuliner",
    "kebutuhan operasional F&B",
    "software bisnis kuliner",
    "supplier bahan baku restoran",
  ],
  ogImageAlt:
    "Boga Loka — mitra kebutuhan operasional bisnis kuliner",
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: seoDefaults.title,
    template: "%s | Boga Loka",
  },
  description: seoDefaults.description,
  keywords: [...seoDefaults.keywords],
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: seoDefaults.title,
    description: seoDefaults.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seoDefaults.title,
    description: seoDefaults.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "business",
};
