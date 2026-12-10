import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { Reveal } from "@/components/animations/Reveal";

export function SolutionsSection() {
  return (
    <section
      id="solusi"
      className="section-shell relative overflow-hidden bg-cream"
      aria-labelledby="solutions-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[28rem] w-[28rem] translate-x-1/3 -translate-y-1/3 rounded-full border border-forest/10"
      />

      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Solusi Bisnis"
              title={
                <span id="solutions-heading">
                  Solusi untuk Setiap Kebutuhan Bisnis Kuliner
                </span>
              }
            />
          </Reveal>
          <Reveal delay={0.12}>
            <p className="max-w-lg text-base leading-8 text-ink-soft lg:pb-2">
              Mulai dari kebutuhan produksi hingga dukungan software
              bisnis, Boga Loka menghadirkan pendekatan yang terintegrasi
              untuk mendukung perjalanan bisnis Anda.
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {solutions.map((solution) => (
            <StaggerItem key={solution.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white shadow-[0_20px_45px_-40px_rgba(23,75,56,0.6)] transition-all duration-500 hover:-translate-y-1 hover:border-forest/20 hover:shadow-card sm:rounded-[1.75rem]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-forest-deep/5 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full border border-cream/25 bg-forest-deep/50 px-3 py-1.5 font-display text-[0.6rem] font-bold tracking-[0.14em] text-cream backdrop-blur-md">
                      {solution.index}
                    </span>
                    {solution.status && (
                      <span className="rounded-full bg-orange px-3 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-forest-deep">
                        {solution.status}
                      </span>
                    )}
                  </div>
                  <h3 className="absolute inset-x-5 bottom-5 font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.045em] text-cream sm:text-[1.85rem]">
                    {solution.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[0.86rem] leading-7 text-ink-soft">
                    {solution.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Kategori ${solution.title}`}>
                    {solution.categories.map((category) => (
                      <li
                        key={category}
                        className="rounded-full border border-forest/12 bg-cream/70 px-2.5 py-1 text-[0.62rem] font-semibold text-forest/75"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#kontak"
                    className="mt-auto flex items-center justify-between gap-3 border-t border-forest/10 pt-5 text-[0.73rem] font-bold text-forest transition-colors hover:text-orange-deep"
                  >
                    {solution.cta}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest/15 transition-colors group-hover:border-orange group-hover:bg-orange">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal delay={0.15}>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-ink-soft">
            Business Software Solutions dikembangkan secara bertahap. Ketersediaan fitur
            akan dikonfirmasi secara transparan sesuai kebutuhan dan tahap
            pengembangan.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
