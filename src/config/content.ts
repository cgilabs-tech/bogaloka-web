import { images } from "./images";
import type {
  BusinessSegment,
  FAQItem,
  NeedCategory,
  NeedCategoryGroup,
  ProcessStep,
  Solution,
  ValueProposition,
} from "@/types";

export const solutions: Solution[] = [
  {
    id: "supply",
    index: "01",
    title: "Supply Solutions",
    description:
      "Dukungan kebutuhan bahan baku dan produk pendukung untuk aktivitas produksi dan operasional usaha kuliner.",
    categories: [
      "Bahan makanan",
      "Bahan minuman",
      "Bahan pendukung produksi",
      "Kemasan",
      "Produk habis pakai",
    ],
    image: images.supply.src,
    imageAlt: images.supply.alt,
    cta: "Diskusikan kebutuhan bahan baku",
  },
  {
    id: "equipment",
    index: "02",
    title: "Equipment & Supplies",
    description:
      "Berbagai kebutuhan peralatan dan perlengkapan untuk mendukung aktivitas bisnis kuliner.",
    categories: [
      "Peralatan dapur",
      "Peralatan produksi",
      "Perlengkapan penyajian",
      "Peralatan pengemasan",
      "Perlengkapan operasional",
    ],
    image: images.equipment.src,
    imageAlt: images.equipment.alt,
    cta: "Diskusikan kebutuhan peralatan",
  },
  {
    id: "digital",
    index: "03",
    title: "Business Software Solutions",
    description:
      "Menyediakan sistem dan aplikasi untuk membantu bisnis kuliner mengelola operasional secara lebih mudah, terintegrasi, dan efisien.",
    categories: [
      "Supply Chain Management (SCM)",
      "Warehouse Management (WMS)",
      "Inventory System",
      "Point of Sale (POS)",
      "Operational Management",
    ],
    image: images.digital.src,
    imageAlt: images.digital.alt,
    cta: "Diskusikan kebutuhan business software",
    status: "Dalam pengembangan bertahap",
  },
];

export const needCategoryGroups: NeedCategoryGroup[] = [
  {
    id: "bahan-supply",
    label: "Bahan & Supply",
    description:
      "Bahan baku, produk olahan, dan kebutuhan pasokan untuk mendukung produksi serta operasional bisnis F&B.",
  },
  {
    id: "peralatan",
    label: "Peralatan",
    description:
      "Peralatan dan perlengkapan untuk persiapan, produksi, pengolahan, penyimpanan, hingga penyajian makanan dan minuman.",
  },
  {
    id: "software-teknologi",
    label: "Software & Teknologi Bisnis",
    description:
      "Solusi digital dan perangkat lunak untuk mengelola, mengotomatisasi, serta meningkatkan efisiensi operasional bisnis F&B.",
  },
];

export const needCategories: NeedCategory[] = [
  {
    id: "bahan-makanan",
    groupId: "bahan-supply",
    label: "Bahan Makanan",
    description: "Bahan baku untuk produksi dan menu usaha kuliner.",
    image: images.categoryFood.src,
    imageAlt: images.categoryFood.alt,
    examples: ["Beras", "tepung", "daging sapi", "ayam", "telur", "sayuran", "buah", "seafood", "rempah", "dan lainnya"],
    inquiryValue: "Bahan Makanan",
  },
  {
    id: "bahan-minuman",
    groupId: "bahan-supply",
    label: "Bahan Minuman",
    description: "Bahan dan produk pendukung untuk kebutuhan minuman.",
    image: images.categoryBeverage.src,
    imageAlt: images.categoryBeverage.alt,
    examples: ["Kopi", "teh", "susu", "cokelat", "sirup", "konsentrat", "bubuk", "topping minuman", "dan lainnya"],
    inquiryValue: "Bahan Minuman",
  },
  {
    id: "frozen-olahan",
    groupId: "bahan-supply",
    label: "Frozen Food & Bahan Olahan",
    description: "Produk beku dan bahan olahan untuk produksi dan penyajian menu.",
    image: images.categoryFrozen.src,
    imageAlt: images.categoryFrozen.alt,
    examples: ["Sosis", "nugget", "kentang beku", "seafood beku", "keju", "margarin", "saus", "bumbu instan", "dan lainnya"],
    inquiryValue: "Frozen Food & Bahan Olahan",
  },
  {
    id: "kemasan-produk",
    groupId: "bahan-supply",
    label: "Kemasan & Packaging",
    description: "Kemasan untuk produk, penyajian, dan distribusi.",
    image: images.categoryPackaging.src,
    imageAlt: images.categoryPackaging.alt,
    examples: ["Food container", "lunch box", "paper cup", "botol", "paper bag", "label produk", "dan lainnya"],
    inquiryValue: "Kemasan & Packaging",
  },
  {
    id: "peralatan-dapur",
    groupId: "peralatan",
    label: "Peralatan Dapur",
    description: "Peralatan persiapan, pemotongan, penimbangan, dan pengolahan awal.",
    image: images.categoryKitchen.src,
    imageAlt: images.categoryKitchen.alt,
    examples: ["Pisau", "talenan", "food processor", "meat grinder", "mixer", "timbangan digital", "dan lainnya"],
    inquiryValue: "Peralatan Dapur",
  },
  {
    id: "peralatan-memasak",
    groupId: "peralatan",
    label: "Peralatan Memasak",
    description: "Peralatan untuk memasak, pemanasan, dan eksekusi produksi.",
    image: images.categoryCooking.src,
    imageAlt: images.categoryCooking.alt,
    examples: ["Kompor", "oven", "deep fryer", "rice cooker besar", "steamer", "kettle", "dan lainnya"],
    inquiryValue: "Peralatan Memasak",
  },
  {
    id: "peralatan-penyimpanan",
    groupId: "peralatan",
    label: "Peralatan Penyimpanan",
    description: "Peralatan penyimpanan bahan baku dan produk agar kualitas terjaga.",
    image: images.categoryStorage.src,
    imageAlt: images.categoryStorage.alt,
    examples: ["Chiller", "freezer", "cold storage", "refrigerator", "rak gudang", "showcase", "dan lainnya"],
    inquiryValue: "Peralatan Penyimpanan",
  },
  {
    id: "perlengkapan-penyajian",
    groupId: "peralatan",
    label: "Perlengkapan Penyajian (Tableware)",
    description: "Perlengkapan penyajian yang menunjang pengalaman pelanggan.",
    image: images.categoryTableware.src,
    imageAlt: images.categoryTableware.alt,
    examples: ["Piring", "mangkuk", "sendok", "garpu", "gelas", "tray", "food warmer", "buffet set", "dan lainnya"],
    inquiryValue: "Perlengkapan Penyajian (Tableware)",
  },
  {
    id: "kebutuhan-operasional",
    groupId: "peralatan",
    label: "Kebutuhan Operasional",
    description: "Produk habis pakai untuk kebersihan dan kelancaran operasional.",
    image: images.categoryOperations.src,
    imageAlt: images.categoryOperations.alt,
    examples: ["Sabun", "hand sanitizer", "tisu", "sarung tangan", "aluminium foil", "plastic wrap", "label", "dan lainnya"],
    inquiryValue: "Kebutuhan Operasional",
  },
  {
    id: "pos-sales",
    groupId: "software-teknologi",
    label: "Point of Sale & Sales Management",
    description: "Mengelola transaksi, pemesanan, pembayaran, dan aktivitas penjualan.",
    image: images.softwarePos.src,
    imageAlt: images.softwarePos.alt,
    examples: ["Restaurant POS", "Cafe POS", "online ordering", "self-service kiosk"],
    inquiryValue: "Point of Sale & Sales Management",
  },
  {
    id: "inventory-warehouse",
    groupId: "software-teknologi",
    label: "Inventory & Warehouse Management",
    description: "Mengelola persediaan, stok, dan pergerakan barang antar lokasi.",
    image: images.softwareInventory.src,
    imageAlt: images.softwareInventory.alt,
    examples: ["Inventory system", "Warehouse Management System (WMS)", "stock opname", "batch & expiry tracking"],
    inquiryValue: "Inventory & Warehouse Management",
  },
  {
    id: "procurement-supply-chain",
    groupId: "software-teknologi",
    label: "Procurement & Supply Chain",
    description: "Mengelola pengadaan, supplier, dan alur pasokan serta distribusi.",
    image: images.softwareProcurement.src,
    imageAlt: images.softwareProcurement.alt,
    examples: ["Supply Chain Management (SCM)", "procurement system", "supplier management", "purchase order"],
    inquiryValue: "Procurement & Supply Chain Management",
  },
  {
    id: "kitchen-production",
    groupId: "software-teknologi",
    label: "Kitchen & Production Management",
    description: "Mengelola menu, resep, produksi, hingga pengendalian biaya.",
    image: images.softwareKitchen.src,
    imageAlt: images.softwareKitchen.alt,
    examples: ["Kitchen management", "recipe system", "food costing", "KDS", "central kitchen"],
    inquiryValue: "Kitchen & Production Management",
  },
  {
    id: "business-analytics",
    groupId: "software-teknologi",
    label: "Business Management & Analytics",
    description: "Mengintegrasikan keuangan, administrasi, kinerja, dan analitik bisnis.",
    image: images.softwareBusiness.src,
    imageAlt: images.softwareBusiness.alt,
    examples: ["ERP", "accounting system", "business intelligence", "multi-branch management"],
    inquiryValue: "Business Management & Analytics",
  },
];

export const valuePropositions: ValueProposition[] = [
  {
    index: "01",
    title: "Beragam Kebutuhan dalam Satu Kanal",
    description:
      "Membantu menghubungkan berbagai kebutuhan operasional usaha kuliner melalui satu jalur komunikasi.",
  },
  {
    index: "02",
    title: "Pendekatan Berbasis Kemitraan",
    description:
      "Mengutamakan pemahaman terhadap kebutuhan dan perkembangan bisnis partner.",
  },
  {
    index: "03",
    title: "Solusi yang Adaptif",
    description:
      "Pendekatan yang dapat disesuaikan dengan karakter dan kebutuhan masing-masing usaha.",
  },
  {
    index: "04",
    title: "Dukungan Software Bisnis",
    description:
      "Mendorong pengelolaan operasional yang lebih terstruktur melalui pemanfaatan software.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    title: "Ceritakan Kebutuhan",
    description:
      "Merchant menyampaikan jenis usaha dan kebutuhan operasional yang ingin didiskusikan.",
  },
  {
    index: "02",
    title: "Diskusikan Solusi",
    description:
      "Boga Loka meninjau kebutuhan dan mendiskusikan opsi yang memungkinkan.",
  },
  {
    index: "03",
    title: "Penawaran dan Kesepakatan",
    description:
      "Detail produk, harga, ketersediaan, dan proses dikonfirmasi bersama.",
  },
  {
    index: "04",
    title: "Mulai Bekerja Sama",
    description:
      "Proses pemenuhan kebutuhan atau implementasi dilakukan sesuai kesepakatan.",
  },
];

export const businessSegments: BusinessSegment[] = [
  {
    title: "Warung dan Usaha Rumahan",
    description:
      "Dukungan kebutuhan operasional untuk usaha yang tumbuh dari dapur rumah.",
    image: images.segmentWarung.src,
    imageAlt: images.segmentWarung.alt,
  },
  {
    title: "Coffee Shop dan Kedai Minuman",
    description:
      "Bahan, perlengkapan, dan peralatan untuk operasional kedai minuman.",
    image: images.segmentCoffee.src,
    imageAlt: images.segmentCoffee.alt,
  },
  {
    title: "Restoran dan Rumah Makan",
    description:
      "Pendekatan kebutuhan untuk operasional restoran dengan alur kerja dinamis.",
    image: images.segmentRestaurant.src,
    imageAlt: images.segmentRestaurant.alt,
  },
  {
    title: "Bakery dan Pastry",
    description:
      "Dukungan bahan dan peralatan untuk produksi bakery dan pastry.",
    image: images.segmentBakery.src,
    imageAlt: images.segmentBakery.alt,
  },
  {
    title: "Catering dan Central Kitchen",
    description:
      "Kebutuhan produksi dalam jumlah lebih besar dan operasional terpusat.",
    image: images.segmentCatering.src,
    imageAlt: images.segmentCatering.alt,
  },
  {
    title: "Food & Beverage Business",
    description:
      "Diskusi kebutuhan yang disesuaikan dengan model dan skala bisnis Anda.",
    image: images.segmentFnb.src,
    imageAlt: images.segmentFnb.alt,
  },
];

export const faqs: FAQItem[] = [
  {
    question: "Boga Loka melayani jenis usaha apa saja?",
    answer:
      "Boga Loka ditujukan untuk berbagai bentuk usaha kuliner, mulai dari warung dan usaha rumahan, coffee shop, restoran, bakery, catering, central kitchen, hingga operator multi-outlet. Kebutuhan setiap usaha dapat berbeda, sehingga kami akan mendiskusikan konteks bisnis Anda terlebih dahulu.",
  },
  {
    question: "Kebutuhan apa saja yang dapat dikonsultasikan?",
    answer:
      "Konsultasi dapat mencakup bahan makanan dan minuman, bahan pendukung produksi, kemasan, produk habis pakai, peralatan dapur dan produksi, perlengkapan penyajian, perlengkapan operasional, serta kebutuhan software bisnis. Ketersediaan dan detail kebutuhan akan dikonfirmasi berdasarkan permintaan Anda.",
  },
  {
    question: "Apakah Boga Loka melayani pembelian rutin untuk usaha?",
    answer:
      "Boga Loka terbuka untuk mendiskusikan kebutuhan pembelian rutin. Pola kebutuhan, volume, jadwal, dan ketersediaan produk akan dibahas bersama agar sesuai dengan operasional usaha Anda. Detail layanan dikonfirmasi pada proses diskusi dan kesepakatan.",
  },
  {
    question: "Bagaimana cara meminta informasi produk dan harga?",
    answer:
      "Anda dapat mengisi formulir merchant pada halaman ini atau menghubungi Boga Loka melalui kanal kontak yang tersedia. Sertakan jenis usaha, kategori kebutuhan, dan konteks penggunaan agar tim dapat meninjau permintaan dengan lebih relevan. Informasi produk dan harga akan diberikan setelah kebutuhan dan ketersediaan dikonfirmasi.",
  },
  {
    question: "Bagaimana cara menjadi supplier atau mitra?",
    answer:
      "Produsen, pemasok, dan distributor dapat mengirimkan informasi melalui formulir supplier. Tim Boga Loka akan meninjau profil perusahaan, kategori produk, dan area distribusi sebelum mendiskusikan kemungkinan kerja sama lebih lanjut. Kerja sama bergantung pada kesesuaian kebutuhan dan proses evaluasi.",
  },
  {
    question: "Apakah Business Software Solutions Boga Loka sudah tersedia?",
    answer:
      "Business Software Solutions Boga Loka dikembangkan secara bertahap dan belum seluruhnya tersedia sebagai produk komersial. Kami terbuka untuk mendiskusikan kebutuhan Supply Chain Management (SCM), Warehouse Management (WMS), dan sistem operasional lainnya untuk memetakan arah yang sesuai. Ketersediaan fitur akan dikonfirmasi secara transparan pada proses diskusi.",
  },
];

export const merchantBusinessTypes = [
  "Restoran",
  "Warung makan",
  "Coffee shop",
  "Bakery",
  "Catering",
  "Usaha rumahan",
  "Lainnya",
] as const;

export const supplierCompanyTypes = [
  "Produsen",
  "Supplier",
  "Distributor",
  "Lainnya",
] as const;

export const supplierProductCategories = [
  "Bahan makanan",
  "Bahan minuman",
  "Kemasan",
  "Peralatan dapur",
  "Perlengkapan penyajian",
  "Kebutuhan operasional",
  "Lainnya",
] as const;
