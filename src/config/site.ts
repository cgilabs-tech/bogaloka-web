/**
 * PROVISIONAL BUSINESS CONFIGURATION
 * ------------------------------------------------------------------
 * Every value in this file is a fictional development placeholder.
 * Replace these values with verified business information before
 * the website is published. Do not treat these details as real.
 */
export const siteConfig = {
  name: "Boga Loka",
  legalName: "Boga Loka",
  tagline:
    "Satu Mitra untuk Mendukung Kebutuhan Bisnis Kuliner Anda.",
  taglineEn: "Everything Your F&B Business Needs, All in One Partner.",
  description:
    "Boga Loka membantu bisnis F&B memenuhi kebutuhan operasional melalui bahan baku, peralatan, perlengkapan usaha, dan software bisnis untuk mendukung perkembangan bisnis kuliner.",
  shortDescription:
    "Mitra bisnis untuk kebutuhan bahan baku, peralatan, perlengkapan, dan software bisnis usaha kuliner.",
  url: "https://bogaloka.example",
  locale: "id_ID",
  language: "id",
  themeColor: "#174B38",
  provisional: true,
} as const;

export const contactConfig = {
  /** PLACEHOLDER — replace before production. */
  email: "hello@bogaloka.example",
  /** PLACEHOLDER — replace before production. */
  whatsappDisplay: "+62 812-0000-0000",
  /** PLACEHOLDER — digits only, international format for wa.me. */
  whatsappNumber: "6281200000000",
  /** PLACEHOLDER — replace before production. */
  phoneDisplay: "+62 812-0000-0000",
  phoneHref: "tel:+6281200000000",
  /** PLACEHOLDER — replace before production. */
  address: "Yogyakarta, Indonesia",
  serviceArea: "Indonesia — area layanan awal, menunggu konfirmasi bisnis.",
  /** PLACEHOLDER — replace before production. */
  instagram: "https://instagram.com/bogaloka",
  /** PLACEHOLDER — replace before production. */
  linkedin: "https://linkedin.com/company/bogaloka",
} as const;

export function getWhatsAppLink(message?: string) {
  const base = `https://wa.me/${contactConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappDefaultMessage =
  "Halo Boga Loka, saya ingin mendiskusikan kebutuhan bisnis kuliner saya.";
