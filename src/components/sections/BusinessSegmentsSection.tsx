import Image from "next/image";
import { businessSegments } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { Reveal } from "@/components/animations/Reveal";

export function BusinessSegmentsSection() {
  return (
    <section
      className="section-shell relative overflow-hidden bg-cream"
      aria-labelledby="segments-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-sage/55 blur-3xl"
      />
      <Container className="relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Segmen Bisnis"
              title={
                <span id="segments-heading">
                  Untuk Berbagai Skala Bisnis Kuliner
                </span>
              }
            />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-md text-sm leading-7 text-ink-soft lg:pb-2">
              Setiap usaha memiliki karakter operasional yang berbeda. Boga
              Loka hadir untuk memahami konteks tersebut sebelum
              merekomendasikan langkah berikutnya.
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="mt-12 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-12">
          {businessSegments.map((segment, index) => (
            <StaggerItem key={segment.title}>
              <article className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-cream-deep sm:rounded-[1.6rem]">
                  <Image
                    src={segment.image}
                    alt={segment.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 to-transparent opacity-80" />
                  <span className="absolute left-4 top-4 rounded-full border border-cream/30 bg-forest-deep/45 px-2.5 py-1 font-display text-[0.58rem] font-bold tracking-[0.14em] text-cream backdrop-blur-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-forest/12 pt-4">
                  <div>
                    <h3 className="font-display text-[1.2rem] font-bold leading-tight tracking-[-0.035em] text-forest">
                      {segment.title}
                    </h3>
                    <p className="mt-2 max-w-[17rem] text-[0.8rem] leading-6 text-ink-soft">
                      {segment.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange"
                  />
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
