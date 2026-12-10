"use client";

import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import type { InquiryApiSuccess } from "@/types";
import { getWhatsAppLink, whatsappDefaultMessage } from "@/config/site";

interface InquirySuccessProps {
  result: InquiryApiSuccess;
  onReset: () => void;
}

export function InquirySuccess({ result, onReset }: InquirySuccessProps) {
  return (
    <div className="rounded-[1.25rem] border border-forest/12 bg-cream/70 p-6 sm:p-8">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-cream">
        <CheckCircle2 className="h-6 w-6 text-orange" aria-hidden="true" />
      </span>

      <h3 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.04em] text-forest">
        {result.demo ? "Formulir tervalidasi — mode demo aktif" : "Permintaan diterima"}
      </h3>
      <p className="mt-3 text-[0.85rem] leading-7 text-ink-soft">
        {result.demo
          ? "Data formulir tidak dikirim atau disimpan. Hubungkan layanan pengiriman pada proyek sebelum situs digunakan untuk menerima permintaan nyata."
          : result.message}
      </p>

      <div className="mt-5 rounded-xl border border-forest/10 bg-white px-4 py-3">
        <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-forest/40">
          Referensi {result.demo ? "demo" : "permintaan"}
        </p>
        <p className="mt-1 font-display text-sm font-bold tracking-[0.04em] text-forest">
          {result.referenceId}
        </p>
      </div>

      <p className="mt-4 text-[0.7rem] leading-5 text-forest/45">
        Ingin melanjutkan percakapan sekarang? Hubungi kanal WhatsApp yang
        tersedia. Nomor kontak pada situs ini masih berupa placeholder
        pengembangan.
      </p>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <a
          href={getWhatsAppLink(whatsappDefaultMessage)}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 text-[0.76rem] font-bold text-cream transition-colors hover:bg-forest-deep"
        >
          <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
          Lanjut via WhatsApp
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-forest/20 px-5 text-[0.76rem] font-bold text-forest transition-colors hover:border-forest"
        >
          Kirim permintaan lain
        </button>
      </div>

      <p className="mt-4 text-center text-[0.62rem] text-forest/35">
        Dengan mengirim formulir, Anda menyetujui{" "}
        <Link
          href="/privacy-policy"
          className="underline underline-offset-2 hover:text-forest"
        >
          Kebijakan Privasi
        </Link>
        .
      </p>
    </div>
  );
}
