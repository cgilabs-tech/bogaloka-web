import { processSteps } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";

export function ProcessSection() {
  return (
    <section
      id="kemitraan"
      className="section-shell bg-white"
      aria-labelledby="process-heading"
    >
      <div id="proses" className="scroll-mt-28" />
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Proses Kemitraan"
            title={
              <span id="process-heading">
                Memulai Kerja Sama dengan Lebih Mudah
              </span>
            }
            description="Empat langkah sederhana untuk memulai diskusi kebutuhan bersama Boga Loka."
          />
        </Reveal>

        <ProcessTimeline steps={processSteps} />

        <Reveal delay={0.16}>
          <div className="mt-14 flex flex-col gap-4 rounded-[1.25rem] border border-forest/10 bg-cream/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-2xl text-[0.82rem] leading-6 text-ink-soft">
              Detail kebutuhan, ketersediaan, dan kesepakatan dibahas secara
              transparan pada proses diskusi. Tidak ada komitmen sebelum
              kesepakatan dikonfirmasi bersama.
            </p>
            <a
              href="#kontak"
              className="shrink-0 font-display text-[0.75rem] font-bold text-forest underline decoration-orange decoration-2 underline-offset-4 transition-colors hover:text-orange-deep"
            >
              Mulai diskusi
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
