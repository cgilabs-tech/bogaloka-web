"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { images } from "@/config/images";
import {
  contactConfig,
  getWhatsAppLink,
  whatsappDefaultMessage,
} from "@/config/site";
import {
  PRESELECT_CATEGORY_EVENT,
  SELECT_INQUIRY_TYPE_EVENT,
  type PreselectCategoryDetail,
} from "@/lib/inquiry-events";
import { trackEvent } from "@/lib/analytics";
import type { InquiryType } from "@/types";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import {
  MerchantInquiryForm,
  type PreselectState,
} from "@/components/forms/MerchantInquiryForm";
import { SupplierInquiryForm } from "@/components/forms/SupplierInquiryForm";

const tabs: Array<{ id: InquiryType; label: string; hint: string }> = [
  { id: "merchant", label: "Merchant", hint: "Kebutuhan usaha kuliner" },
  { id: "supplier", label: "Supplier", hint: "Pengajuan kerja sama" },
];

export function ContactSection() {
  const [type, setType] = useState<InquiryType>("merchant");
  const [preselect, setPreselect] = useState<PreselectState | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = tabs.length - 1;
    }

    if (next === null) return;
    event.preventDefault();
    setType(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  useEffect(() => {
    const onPreselect = (event: Event) => {
      const detail = (event as CustomEvent<PreselectCategoryDetail>).detail;
      if (!detail?.category) return;
      setType(detail.inquiryType ?? "merchant");
      setPreselect({
        category: detail.category,
        note: detail.note,
        nonce: Date.now(),
      });
    };

    const onSelectType = (event: Event) => {
      const detail = (event as CustomEvent<InquiryType>).detail;
      if (detail === "merchant" || detail === "supplier") setType(detail);
    };

    window.addEventListener(PRESELECT_CATEGORY_EVENT, onPreselect);
    window.addEventListener(SELECT_INQUIRY_TYPE_EVENT, onSelectType);

    return () => {
      window.removeEventListener(PRESELECT_CATEGORY_EVENT, onPreselect);
      window.removeEventListener(SELECT_INQUIRY_TYPE_EVENT, onSelectType);
    };
  }, []);

  return (
    <section
      id="kontak"
      className="section-shell bg-white"
      aria-labelledby="contact-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                eyebrow="Kontak & Permintaan"
                title={
                  <span id="contact-heading">
                    Mari Berdiskusi tentang Kebutuhan Anda
                  </span>
                }
                description="Pilih jalur yang sesuai. Ceritakan konteks usaha atau penawaran Anda agar diskusi dapat dimulai dengan lebih relevan."
              />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-9 grid gap-3">
                <a
                  href={getWhatsAppLink(whatsappDefaultMessage)}
                  target="_blank"
                  rel="noreferrer noopener"
                  onClick={() =>
                    trackEvent("whatsapp_click", { location: "contact_section" })
                  }
                  className="group flex items-center gap-4 rounded-[1rem] border border-forest/10 bg-cream/60 p-4 transition-colors hover:border-forest/25 hover:bg-cream"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                    <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-forest-soft">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-forest">
                      {contactConfig.whatsappDisplay}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-forest/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${contactConfig.email}`}
                  className="group flex items-center gap-4 rounded-[1rem] border border-forest/10 bg-cream/60 p-4 transition-colors hover:border-forest/25 hover:bg-cream"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange-deep">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-forest-soft">
                      Email
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-semibold text-forest">
                      {contactConfig.email}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 rounded-[1rem] border border-forest/10 bg-cream/60 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.12em] text-forest-soft">
                      Lokasi & area layanan
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-forest">
                      {contactConfig.address}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-ink-soft">
                      {contactConfig.serviceArea}
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-6 flex items-start gap-3 rounded-[1rem] border border-orange/30 bg-orange/10 p-4">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-deep" aria-hidden="true" />
                <p className="text-xs leading-5 text-ink-soft">
                  <span className="font-bold text-forest">
                    Catatan pengembangan:
                  </span>{" "}
                  informasi kontak, sosial, dan area layanan di situs ini masih
                  berupa placeholder dan belum diverifikasi sebagai informasi
                  operasional final.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="relative mt-7 hidden overflow-hidden rounded-[1.25rem] lg:block">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={images.contact.src}
                    alt={images.contact.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 32vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 to-transparent" />
                <p className="absolute inset-x-5 bottom-4 font-display text-sm font-bold leading-snug tracking-[-0.02em] text-cream">
                  Diskusi dimulai dengan memahami konteks, bukan langsung
                  menawarkan produk.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} y={30}>
            <div className="overflow-hidden rounded-[1.5rem] border border-forest/12 bg-cream/60 p-4 shadow-[0_30px_80px_-55px_rgba(23,75,56,0.55)] sm:rounded-[1.75rem] sm:p-6 lg:p-7">
              <div
                role="tablist"
                aria-label="Jenis permintaan"
                className="grid grid-cols-2 gap-1.5 rounded-full border border-forest/10 bg-white p-1.5"
              >
                {tabs.map((tab, index) => {
                  const active = type === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      type="button"
                      role="tab"
                      id={`tab-${tab.id}`}
                      aria-selected={active}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={active ? 0 : -1}
                      onClick={() => setType(tab.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={cn(
                        "flex min-h-12 flex-col items-center justify-center rounded-full px-3 transition-all duration-300",
                        active
                          ? "bg-forest text-cream shadow-[0_10px_24px_-16px_rgba(23,75,56,0.8)]"
                          : "text-forest hover:text-forest-deep",
                      )}
                    >
                      <span className="font-display text-[0.8rem] font-bold">
                        {tab.label}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 hidden text-xs sm:block",
                          active ? "text-cream/80" : "text-ink-soft",
                        )}
                      >
                        {tab.hint}
                      </span>
                    </button>
                  );
                })}
              </div>

              {preselect && type === "merchant" && (
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-orange/30 bg-orange/10 px-3.5 py-2.5">
                  <span className="rounded-full bg-orange px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-forest-deep">
                    Terpilih
                  </span>
                  <p className="flex-1 text-[0.7rem] font-semibold text-forest">
                    {preselect.category}
                  </p>
                  <button
                    type="button"
                    aria-label="Hapus pilihan kategori"
                    onClick={() => setPreselect(null)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-forest/45 hover:bg-white hover:text-forest"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              <div className="mt-5">
                <div
                  role="tabpanel"
                  id="panel-merchant"
                  aria-labelledby="tab-merchant"
                  hidden={type !== "merchant"}
                >
                  <div className="mb-5 flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                      <Phone className="h-4 w-4 text-orange" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold tracking-[-0.02em] text-forest">
                        Permintaan Merchant
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                        Untuk pemilik atau pengelola usaha kuliner.
                      </p>
                    </div>
                  </div>
                  <MerchantInquiryForm preselect={preselect} />
                </div>

                <div
                  role="tabpanel"
                  id="panel-supplier"
                  aria-labelledby="tab-supplier"
                  hidden={type !== "supplier"}
                >
                  <div className="mb-5 flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange text-forest-deep">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold tracking-[-0.02em] text-forest">
                        Pengajuan Supplier
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-ink-soft">
                        Untuk produsen, supplier, dan distributor.
                      </p>
                    </div>
                  </div>
                  <SupplierInquiryForm />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
