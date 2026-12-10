import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { TrackedButton } from "@/components/ui/TrackedButton";
import { SupplierCTA } from "@/components/ui/SupplierCTA";
import { Reveal } from "@/components/animations/Reveal";
import { EcosystemDiagram } from "@/components/sections/EcosystemDiagram";

export function CTASection() {
  return (
    <section
      className="grain relative overflow-hidden bg-orange py-20 sm:py-24 lg:py-28"
      aria-labelledby="cta-heading"
    >
      <EcosystemDiagram className="pointer-events-none absolute inset-0 h-full w-full text-forest/15" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full border border-forest/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full border border-forest/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-1/2 hidden -translate-y-1/2 rotate-12 lg:block"
      >
        <span className="font-display text-[13rem] font-extrabold leading-none tracking-[-0.08em] text-forest/[0.06]">
          BL
        </span>
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal>
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-forest">
              Mulai dari percakapan singkat
            </p>
            <h2
              id="cta-heading"
              className="mx-auto mt-6 max-w-[19ch] font-display text-[clamp(2.5rem,5.6vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.06em] text-forest-deep"
            >
              Siap Mendiskusikan Kebutuhan Bisnis Kuliner Anda?
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-[0.94rem] leading-7 text-forest-deep">
              Ceritakan kebutuhan usaha Anda. Tim Boga Loka dapat membantu
              mendiskusikan opsi solusi yang relevan.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <TrackedButton
                href="#kontak"
                event="primary_cta_click"
                label="Hubungi Boga Loka"
                location="final_cta"
                variant="primary"
                size="lg"
                withArrow
              >
                Hubungi Boga Loka
              </TrackedButton>
              <SupplierCTA
                location="final_cta"
                variant="secondary"
                size="lg"
              >
                Ajukan Kerja Sama Supplier
              </SupplierCTA>
            </div>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-forest">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              Bahan baku · Peralatan · Perlengkapan · Software
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
