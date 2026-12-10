import { Asterisk } from "lucide-react";
import { valuePropositions } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { Reveal } from "@/components/animations/Reveal";

export function WhyUsSection() {
  return (
    <section
      className="section-shell relative overflow-hidden bg-cream-deep"
      aria-labelledby="why-heading"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 bottom-10 h-64 w-64 rounded-full border border-forest/10"
      />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Mengapa Boga Loka"
                title={
                  <span id="why-heading">
                    Membangun Kemitraan, Bukan Sekadar Transaksi.
                  </span>
                }
                titleClassName="max-w-[12ch]"
              />
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-9 flex items-start gap-4 border-t border-forest/15 pt-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange-deep">
                  <Asterisk className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="max-w-sm text-sm leading-7 text-ink-soft">
                  Pendekatan yang mengutamakan pemahaman kebutuhan, komunikasi
                  yang jelas, dan solusi yang dapat menyesuaikan diri dengan
                  perkembangan usaha.
                </p>
              </div>
            </Reveal>
          </div>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {valuePropositions.map((value) => (
              <StaggerItem key={value.index} className="h-full">
                <article className="group flex h-full min-h-[13.5rem] flex-col justify-between rounded-[1.25rem] border border-forest/10 bg-cream/75 p-6 transition-colors duration-300 hover:border-forest/20 hover:bg-white">
                  <span className="font-display text-xs font-bold tracking-[0.16em] text-orange-deep">
                    {value.index}
                  </span>
                  <div className="mt-8">
                    <h3 className="max-w-[16rem] font-display text-xl font-bold leading-[1.15] tracking-[-0.035em] text-forest">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-[0.82rem] leading-6 text-ink-soft">
                      {value.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
