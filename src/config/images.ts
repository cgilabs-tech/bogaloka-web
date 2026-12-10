/**
 * TEMPORARY PHOTOGRAPHY
 * ------------------------------------------------------------------
 * Images are served from `public/images` for development preview only.
 * Replace them with owned/licensed brand photography before production.
 * Original Unsplash source links are kept in each `source` field.
 * Keep the same object shape to avoid component changes.
 */
export interface ImageAsset {
  src: string;
  alt: string;
  /** Source page for attribution / replacement tracking. */
  source: string;
}

const localImageFiles: Record<string, string> = {
  "photo-1556911220-bff31c812dba": "hero-kitchen",
  "photo-1542838132-92c53300491e": "ingredients",
  "photo-1556910103-1c02745aae4d": "equipment",
  "photo-1414235077428-338989a2e8c0": "about",
  "photo-1550966871-3ed3cdb5ed0c": "about-detail",
  "photo-1495474472287-4d71bcdd2085": "beverage",
  "photo-1601598851547-4302969d0614": "packaging",
  "photo-1586528116311-ad8dd3c8310d": "operations",
  "photo-1555396273-367ea4eb4db5": "warung",
  "photo-1554118811-1e0d58224f24": "coffee",
  "photo-1517248135467-4c7edcad34c4": "restaurant",
  "photo-1509440159596-0249088772ff": "bakery",
  "photo-1555244162-803834f70033": "catering",
  "photo-1577219491135-ce391730fb2c": "fnb",
  "photo-1521737711867-e3b97375f902": "contact",
};

function imageAsset(id: string) {
  return `/images/${localImageFiles[id]}.avif`;
}

export const images = {
  heroKitchen: {
    src: imageAsset("photo-1556911220-bff31c812dba"),
    alt: "Aktivitas persiapan makanan di dapur komersial yang profesional",
    source: "https://unsplash.com/photos/photo-1556911220-bff31c812dba",
  },
  heroIngredients: {
    src: imageAsset("photo-1542838132-92c53300491e"),
    alt: "Bahan makanan segar yang ditata untuk kebutuhan produksi kuliner",
    source: "https://unsplash.com/photos/photo-1542838132-92c53300491e",
  },
  heroEquipment: {
    src: imageAsset("photo-1556910103-1c02745aae4d"),
    alt: "Peralatan dan peralatan masak di dapur profesional",
    source: "https://unsplash.com/photos/photo-1556910103-1c02745aae4d",
  },
  about: {
    src: imageAsset("photo-1414235077428-338989a2e8c0"),
    alt: "Suasana operasional restoran dengan penyajian makanan yang tertata",
    source: "https://unsplash.com/photos/photo-1414235077428-338989a2e8c0",
  },
  aboutDetail: {
    src: imageAsset("photo-1550966871-3ed3cdb5ed0c"),
    alt: "Kemasan dan perlengkapan usaha yang siap digunakan",
    source: "https://unsplash.com/photos/photo-1550966871-3ed3cdb5ed0c",
  },
  supply: {
    src: imageAsset("photo-1542838132-92c53300491e"),
    alt: "Bahan baku makanan segar untuk kebutuhan bisnis kuliner",
    source: "https://unsplash.com/photos/photo-1542838132-92c53300491e",
  },
  equipment: {
    src: imageAsset("photo-1556910103-1c02745aae4d"),
    alt: "Peralatan dapur komersial untuk operasional usaha kuliner",
    source: "https://unsplash.com/photos/photo-1556910103-1c02745aae4d",
  },
  digital: {
    src: "/images/business-software.webp",
    alt: "Pemantauan operasional bisnis kuliner melalui aplikasi manajemen",
    source:
      "https://cherryberryrms.com/wp-content/uploads/2026/08/POS-Inventory-Management-System-for-Restaurants-1024x683.webp",
  },
  categoryFood: {
    src: imageAsset("photo-1542838132-92c53300491e"),
    alt: "Bahan makanan segar untuk kebutuhan operasional kuliner",
    source: "https://unsplash.com/photos/photo-1542838132-92c53300491e",
  },
  categoryBeverage: {
    src: imageAsset("photo-1495474472287-4d71bcdd2085"),
    alt: "Bahan minuman dan kopi untuk kedai minuman",
    source: "https://unsplash.com/photos/photo-1495474472287-4d71bcdd2085",
  },
  categoryPackaging: {
    src: imageAsset("photo-1601598851547-4302969d0614"),
    alt: "Kemasan produk untuk usaha makanan dan minuman",
    source: "https://unsplash.com/photos/photo-1601598851547-4302969d0614",
  },
  categoryKitchen: {
    src: imageAsset("photo-1556910103-1c02745aae4d"),
    alt: "Peralatan dapur untuk operasional bisnis kuliner",
    source: "https://unsplash.com/photos/photo-1556910103-1c02745aae4d",
  },
  categoryServing: {
    src: imageAsset("photo-1414235077428-338989a2e8c0"),
    alt: "Perlengkapan penyajian untuk restoran dan katering",
    source: "https://unsplash.com/photos/photo-1414235077428-338989a2e8c0",
  },
  categoryOperations: {
    src: imageAsset("photo-1586528116311-ad8dd3c8310d"),
    alt: "Aktivitas pergudangan dan kebutuhan operasional bisnis",
    source: "https://unsplash.com/photos/photo-1586528116311-ad8dd3c8310d",
  },
  segmentWarung: {
    src: imageAsset("photo-1555396273-367ea4eb4db5"),
    alt: "Suasana usaha makanan rumahan yang sedang melayani pelanggan",
    source: "https://unsplash.com/photos/photo-1555396273-367ea4eb4db5",
  },
  segmentCoffee: {
    src: imageAsset("photo-1554118811-1e0d58224f24"),
    alt: "Suasana coffee shop dengan area bar dan tempat duduk",
    source: "https://unsplash.com/photos/photo-1554118811-1e0d58224f24",
  },
  segmentRestaurant: {
    src: imageAsset("photo-1517248135467-4c7edcad34c4"),
    alt: "Interior restoran modern yang siap melayani pelanggan",
    source: "https://unsplash.com/photos/photo-1517248135467-4c7edcad34c4",
  },
  segmentBakery: {
    src: imageAsset("photo-1509440159596-0249088772ff"),
    alt: "Produk bakery dan pastry yang baru dipanggang",
    source: "https://unsplash.com/photos/photo-1509440159596-0249088772ff",
  },
  segmentCatering: {
    src: imageAsset("photo-1555244162-803834f70033"),
    alt: "Persiapan sajian katering dalam jumlah besar",
    source: "https://unsplash.com/photos/photo-1555244162-803834f70033",
  },
  segmentFnb: {
    src: imageAsset("photo-1577219491135-ce391730fb2c"),
    alt: "Tim dapur profesional saat menyiapkan hidangan",
    source: "https://unsplash.com/photos/photo-1577219491135-ce391730fb2c",
  },
  supplier: {
    src: imageAsset("photo-1586528116311-ad8dd3c8310d"),
    alt: "Aktivitas distribusi dan pergudangan pemasok produk kuliner",
    source: "https://unsplash.com/photos/photo-1586528116311-ad8dd3c8310d",
  },
  contact: {
    src: imageAsset("photo-1521737711867-e3b97375f902"),
    alt: "Diskusi tim bisnis untuk merencanakan kebutuhan operasional",
    source: "https://unsplash.com/photos/photo-1521737711867-e3b97375f902",
  },
  categoryFrozen: {
    src: imageAsset("photo-1555244162-803834f70033"),
    alt: "Produk frozen food dan bahan olahan siap produksi",
    source: "https://unsplash.com/photos/photo-1555244162-803834f70033",
  },
  categoryCooking: {
    src: imageAsset("photo-1556911220-bff31c812dba"),
    alt: "Proses memasak dengan peralatan masak di dapur profesional",
    source: "https://unsplash.com/photos/photo-1556911220-bff31c812dba",
  },
  categoryStorage: {
    src: imageAsset("photo-1586528116311-ad8dd3c8310d"),
    alt: "Penyimpanan dan pergudangan bahan baku bisnis kuliner",
    source: "https://unsplash.com/photos/photo-1586528116311-ad8dd3c8310d",
  },
  categoryTableware: {
    src: imageAsset("photo-1517248135467-4c7edcad34c4"),
    alt: "Perlengkapan penyajian dan tableware untuk pengalaman pelanggan",
    source: "https://unsplash.com/photos/photo-1517248135467-4c7edcad34c4",
  },
  softwarePos: {
    src: "/images/business-software.webp",
    alt: "Sistem point of sale dan manajemen penjualan untuk bisnis kuliner",
    source:
      "https://cherryberryrms.com/wp-content/uploads/2026/08/POS-Inventory-Management-System-for-Restaurants-1024x683.webp",
  },
  softwareInventory: {
    src: imageAsset("photo-1586528116311-ad8dd3c8310d"),
    alt: "Sistem inventory dan manajemen gudang untuk operasional bisnis kuliner",
    source: "https://unsplash.com/photos/photo-1586528116311-ad8dd3c8310d",
  },
  softwareProcurement: {
    src: imageAsset("photo-1542838132-92c53300491e"),
    alt: "Pengelolaan pengadaan dan rantai pasok kebutuhan bisnis kuliner",
    source: "https://unsplash.com/photos/photo-1542838132-92c53300491e",
  },
  softwareKitchen: {
    src: imageAsset("photo-1577219491135-ce391730fb2c"),
    alt: "Sistem manajemen dapur dan produksi untuk tim dapur profesional",
    source: "https://unsplash.com/photos/photo-1577219491135-ce391730fb2c",
  },
  softwareBusiness: {
    src: imageAsset("photo-1414235077428-338989a2e8c0"),
    alt: "Analitik dan pelaporan bisnis untuk mengelola operasional kuliner",
    source: "https://unsplash.com/photos/photo-1414235077428-338989a2e8c0",
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof images;
