import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { contactConfig, siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan Privasi Boga Loka mengenai pengelolaan data yang dikirim melalui formulir konsultasi dan kemitraan.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "1. Ruang Lingkup",
    body: [
      "Kebijakan Privasi ini menjelaskan bagaimana Boga Loka menangani informasi yang Anda kirimkan melalui formulir merchant, formulir supplier, atau kanal kontak yang tersedia pada situs ini.",
      "Situs ini masih menggunakan informasi bisnis dan kontak placeholder untuk keperluan pengembangan. Kebijakan ini perlu ditinjau kembali sebelum situs digunakan secara operasional.",
    ],
  },
  {
    title: "2. Data yang Dapat Dikumpulkan",
    body: [
      "Formulir merchant dapat meminta nama lengkap, nama usaha, nomor WhatsApp, email opsional, jenis usaha, kota atau lokasi usaha, kebutuhan yang ingin didiskusikan, catatan tambahan, dan persetujuan privasi.",
      "Formulir supplier dapat meminta nama PIC, nama perusahaan atau usaha, nomor WhatsApp, email, jenis perusahaan, kategori produk, area distribusi, catatan atau penawaran singkat, dan persetujuan privasi.",
    ],
  },
  {
    title: "3. Tujuan Penggunaan",
    body: [
      "Data digunakan untuk meninjau dan menindaklanjuti permintaan konsultasi, mengevaluasi pengajuan kerja sama, serta berkomunikasi mengenai kebutuhan atau penawaran yang Anda sampaikan.",
      "Boga Loka tidak menggunakan data formulir untuk membuat profil iklan pihak ketiga tanpa dasar yang sah dan persetujuan yang diperlukan.",
    ],
  },
  {
    title: "4. Mode Demo dan Penyimpanan",
    body: [
      "Pada tahap pengembangan ini, formulir berjalan dalam mode demo. Data yang Anda isi tidak dikirim, disimpan, atau diteruskan kepada pihak ketiga oleh layanan formulir demo.",
      "Sebelum situs diaktifkan untuk menerima permintaan nyata, pemilik proyek perlu menghubungkan layanan pengiriman, menetapkan masa retensi, dan meninjau dasar pemrosesan serta kewajiban hukum yang berlaku.",
    ],
  },
  {
    title: "5. Berbagi Data",
    body: [
      "Boga Loka tidak menjual data pribadi. Jika di masa depan data dibagikan kepada penyedia layanan yang mendukung operasional, pembagian tersebut harus dibatasi pada kebutuhan layanan, diatur dengan perjanjian yang sesuai, dan dijelaskan dalam pembaruan kebijakan ini.",
    ],
  },
  {
    title: "6. Keamanan",
    body: [
      "Boga Loka berupaya menerapkan langkah teknis dan organisasi yang wajar untuk melindungi informasi. Namun, tidak ada metode transmisi atau penyimpanan yang dapat dijamin sepenuhnya aman.",
      "Jangan mengirimkan data sensitif, data keuangan, kredensial, atau informasi rahasia melalui formulir yang belum terhubung ke layanan produksi.",
    ],
  },
  {
    title: "7. Hak Anda",
    body: [
      "Anda dapat meminta informasi mengenai data yang Anda kirimkan, meminta pembaruan atau koreksi, atau menarik persetujuan sesuai ketentuan yang berlaku. Permintaan dapat disampaikan melalui kanal kontak yang tercantum di bawah.",
      "Karena kontak pada situs ini masih berupa placeholder pengembangan, kanal kontak final harus ditetapkan sebelum situs dipublikasikan secara operasional.",
    ],
  },
  {
    title: "8. Perubahan Kebijakan",
    body: [
      "Kebijakan ini dapat diperbarui ketika layanan, proses bisnis, atau persyaratan hukum berubah. Versi terbaru akan ditampilkan pada halaman ini dengan tanggal pembaruan yang sesuai.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="bg-cream pb-24 pt-28 sm:pt-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest/55 transition-colors hover:text-forest"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Kembali ke beranda
          </Link>

          <p className="eyebrow mt-10 text-orange-deep">Legal</p>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.4rem)] font-extrabold leading-[1] tracking-[-0.055em] text-forest">
            Kebijakan Privasi
          </h1>
          <p className="mt-5 text-sm leading-7 text-ink-soft">
            Terakhir diperbarui: 9 Desember 2026. Dokumen ini adalah kerangka
            awal untuk keperluan pengembangan dan bukan nasihat hukum final.
          </p>

          <div className="mt-8 rounded-[1.1rem] border border-orange/30 bg-orange/10 p-5">
            <p className="text-[0.75rem] leading-6 text-forest/65">
              <span className="font-bold text-forest">Catatan penting:</span>{" "}
              Informasi kontak pada situs ini masih berupa placeholder. Jangan
              menganggap alamat email, nomor telepon, atau area layanan sebagai
              informasi operasional yang telah diverifikasi.
            </p>
          </div>

          <article className="mt-12 divide-y divide-forest/12 border-y border-forest/12">
            {sections.map((section) => (
              <section key={section.title} className="py-8">
                <h2 className="font-display text-xl font-bold tracking-[-0.03em] text-forest">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-[0.88rem] leading-7 text-ink-soft"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </article>

          <section className="mt-10" aria-labelledby="privacy-contact">
            <h2
              id="privacy-contact"
              className="font-display text-xl font-bold tracking-[-0.03em] text-forest"
            >
              9. Kontak
            </h2>
            <p className="mt-3 text-[0.88rem] leading-7 text-ink-soft">
              Pertanyaan mengenai kebijakan ini dapat disampaikan melalui
              alamat email placeholder berikut:{" "}
              <a
                href={`mailto:${contactConfig.email}`}
                className="font-semibold text-forest underline underline-offset-2"
              >
                {contactConfig.email}
              </a>
              . Ganti dengan kontak resmi sebelum publikasi. Informasi umum
              tentang {siteConfig.name} tersedia pada halaman utama.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
