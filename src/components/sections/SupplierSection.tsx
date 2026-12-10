import { Fragment } from "react";
import { ArrowRight, Handshake, PackageCheck, Store } from "lucide-react";
import { images } from "@/config/images";
import { Container } from "@/components/ui/Container";
import { SupplierCTA } from "@/components/ui/SupplierCTA";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";

const chain = [
  { icon: PackageCheck, label: "Supplier" },
  { icon: Handshake, label: "Boga Loka" },
  { icon: Store, label: "Merchant" },
];

export function SupplierSection() {
  return (
    <section
      id="supplier"
      className="grain relative overflow-hidden bg-forest py-20 text-cream sm:py-24 lg:py-28"
      aria-labelledby="supplier-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[26rem] w-[26rem] rounded-full border border-cream/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-forest-soft/60 blur-3xl"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow text-orange">Kemitraan Supplier</p>
              <h2
                id="supplier-heading"
                className="mt-6 max-w-[12ch] font-display text-[clamp(2.3rem,4.8vw,4.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em]"
              >
                Tumbuh Bersama sebagai Mitra Boga Loka
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-[0.95rem] leading-8 text-cream/65">
                Kami terbuka untuk menjajaki kerja sama dengan produsen,
                pemasok, dan distributor yang memiliki produk relevan untuk
                kebutuhan bisnis kuliner.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <SupplierCTA
                  location="supplier_section"
                  variant="light"
                  size="lg"
                  withArrow
                >
                  Ajukan Kerja Sama Supplier
                </SupplierCTA>
                <a
                  href="#supplier-info"
                  className="inline-flex min-h-[3.35rem] items-center justify-center rounded-full border border-cream/25 px-6 text-[0.88rem] font-bold text-cream/85 transition-colors hover:border-cream hover:text-cream"
                >
                  Kriteria Kemitraan
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <p
                id="supplier-info"
                className="mt-7 max-w-lg scroll-mt-32 text-sm leading-6 text-cream/70"
              >
                Setiap pengajuan akan ditinjau berdasarkan kesesuaian produk,
                kapasitas, dan kebutuhan partner. Kerja sama tidak dijamin
                sebelum melalui proses evaluasi dan kesepakatan.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16} y={34}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2.3rem] border border-orange/35"
              />
              <ParallaxImage
                src={images.supplier.src}
                alt={images.supplier.alt}
                className="aspect-[4/3] w-full rounded-[1.75rem] bg-forest-deep sm:aspect-[5/4]"
                sizes="(max-width: 1024px) 100vw, 46vw"
                strength={16}
              />
              <div className="relative z-10 mx-4 -mt-10 rounded-[1.25rem] bg-cream p-4 text-forest shadow-[0_22px_50px_-25px_rgba(0,0,0,0.45)] sm:mx-6 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest/75">
                  Relasi yang saling terhubung
                </p>
                <div className="mt-5 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-start gap-x-1">
                  {chain.map(({ icon: Icon, label }, index) => {
                    const isHub = label === "Boga Loka";
                    return (
                      <Fragment key={label}>
                        <div className="flex min-w-0 flex-col items-center gap-2 text-center">
                          <span
                            className={
                              isHub
                                ? "flex h-12 w-12 items-center justify-center rounded-full bg-forest text-orange shadow-[0_8px_20px_-8px_rgba(23,75,56,0.7)] ring-4 ring-orange/15"
                                : "flex h-10 w-10 items-center justify-center rounded-full bg-sage text-forest ring-1 ring-forest/10"
                            }
                          >
                            <Icon
                              className={isHub ? "h-5 w-5" : "h-4 w-4"}
                              aria-hidden="true"
                            />
                          </span>
                          <span
                            className={
                              isHub
                                ? "text-[0.68rem] font-extrabold uppercase tracking-[0.08em] text-forest"
                                : "text-[0.68rem] font-bold uppercase tracking-[0.08em] text-forest/70"
                            }
                          >
                            {label}
                          </span>
                        </div>
                        {index < chain.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="relative flex h-12 w-6 items-center justify-center sm:w-10"
                          >
                            <span className="h-px w-full bg-gradient-to-r from-forest/10 via-forest/30 to-forest/10" />
                            <ArrowRight className="absolute -right-0.5 h-3 w-3 text-forest/50" />
                          </span>
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
