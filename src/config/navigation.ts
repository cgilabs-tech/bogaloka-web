export interface NavItem {
  label: string;
  href: string;
}

export const navigation: NavItem[] = [
  { label: "Solusi", href: "#solusi" },
  { label: "Kategori Kebutuhan", href: "#kategori" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Kemitraan", href: "#kemitraan" },
  { label: "Kontak", href: "#kontak" },
];

export const footerNavigation = {
  main: [
    { label: "Tentang Boga Loka", href: "#tentang" },
    { label: "Solusi Bisnis", href: "#solusi" },
    { label: "Kategori Kebutuhan", href: "#kategori" },
    { label: "Proses Kemitraan", href: "#proses" },
    { label: "FAQ", href: "#faq" },
  ],
  solutions: [
    { label: "Supply Solutions", href: "#solusi" },
    { label: "Equipment & Supplies", href: "#solusi" },
    { label: "Business Software Solutions", href: "#solusi" },
    { label: "Kemitraan Supplier", href: "#supplier" },
  ],
} as const;
