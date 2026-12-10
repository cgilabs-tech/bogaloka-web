import {
  ArrowDown,
  Boxes,
  ChefHat,
  Layers3,
  Sparkles,
} from "lucide-react";
import { images } from "@/config/images";
import { Container } from "@/components/ui/Container";
import { TrackedButton } from "@/components/ui/TrackedButton";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { HeroThumbnailCards } from "@/components/sections/HeroThumbnailCards";

const pillars = [
  { icon: Boxes, label: "Bahan & Supply" },
  { icon: ChefHat, label: "Peralatan" },
  { icon: Sparkles, label: "Software & Teknologi Bisnis" },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="grain relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-32 lg:min-h-svh lg:pb-14 lg:pt-36"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full bg-sage/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)]"
      >
        <div className="hairline-grid h-full w-full" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10 xl:gap-16">
          <div className="lg:pb-8">
            <Reveal>
              <p className="eyebrow text-orange-deep">
                <span className="h-2 w-2 rounded-full bg-orange" />
                Business Partner for F&amp;B
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h1
                id="hero-heading"
                className="mt-7 max-w-[13ch] font-display text-[clamp(3rem,6.5vw,5.9rem)] font-extrabold leading-[0.96] tracking-[-0.065em] text-forest"
              >
                Satu Mitra untuk{" "}
                <span className="relative inline-block text-forest-soft">
                  Mendukung
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 60"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-7 left-0 h-14 w-full text-orange"
                  >
                    <path
                      d="M8 9C115 43 205 43 312 9Q318 10 312 11.5C205 56 115 56 8 11.5Q2 10 8 9Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>{" "}
                <span className="relative z-10">
                  Kebutuhan Bisnis Kuliner Anda.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-[35rem] text-[0.98rem] leading-8 text-ink-soft sm:text-[1.06rem]">
                Boga Loka membantu pelaku usaha kuliner memenuhi kebutuhan
                operasional melalui bahan baku, peralatan, perlengkapan, dan
                software bisnis yang dapat berkembang bersama bisnis Anda.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedButton
                  href="#kontak"
                  event="primary_cta_click"
                  label="Konsultasikan Kebutuhan Bisnis"
                  location="hero"
                  size="lg"
                  withArrow
                >
                  Konsultasikan Kebutuhan Bisnis
                </TrackedButton>
                <TrackedButton
                  href="#solusi"
                  event="navigation_click"
                  label="Jelajahi Solusi Kami"
                  location="hero"
                  variant="secondary"
                  size="lg"
                >
                  Jelajahi Solusi Kami
                </TrackedButton>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-forest/12 pt-6">
                {pillars.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest/80"
                  >
                    <Icon className="h-3.5 w-3.5 text-orange-deep" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18} y={36} className="relative">
            <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -right-3 top-16 h-28 w-28 rounded-full border border-forest/15 sm:h-40 sm:w-40 lg:-right-8"
              />
              <div
                aria-hidden="true"
                className="absolute -right-1 top-28 h-14 w-14 rounded-full bg-orange/90 sm:top-32 sm:h-20 sm:w-20 lg:-right-4"
              />
              <div className="hero-orb absolute -right-1 -top-5 z-20 flex h-24 w-24 items-center justify-center rounded-full sm:h-28 sm:w-28 lg:-right-5 lg:-top-7">
                <span className="absolute inset-0 animate-ping rounded-full bg-orange/30 [animation-duration:2.5s]" aria-hidden="true" />
                <span className="relative flex h-14 w-14 flex-col items-center justify-center rounded-full bg-cream/95 text-center font-display text-[0.55rem] font-bold uppercase leading-tight tracking-[0.12em] text-forest sm:h-16 sm:w-16">
                  Satu
                  <span className="text-orange-deep">Ekosistem</span>
                </span>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-forest/10 bg-forest shadow-soft sm:rounded-[2.5rem]">
                <ParallaxImage
                  src={images.heroKitchen.src}
                  alt={images.heroKitchen.alt}
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="aspect-[4/5] w-full sm:aspect-[5/5.6]"
                  strength={20}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 rounded-[1.25rem] border border-cream/15 bg-forest-deep/70 p-4 text-cream backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange">
                        Kebutuhan operasional
                      </p>
                      <p className="mt-2 max-w-[18rem] font-display text-[1.02rem] font-bold leading-snug tracking-[-0.02em] sm:text-xl">
                        Satu jalur untuk kebutuhan yang terus berkembang.
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream/10">
                      <Layers3 className="h-4 w-4 text-orange" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              <HeroThumbnailCards />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-forest/12 pt-5 lg:mt-16">
          <a
            href="#tentang"
            className="group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.12em] text-forest/80 transition-colors hover:text-forest"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 transition-colors group-hover:border-forest">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            Kenali Boga Loka
          </a>
          <p className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-forest/70 sm:block">
            Supply · Equipment · Software
          </p>
        </div>
      </Container>
    </section>
  );
}
