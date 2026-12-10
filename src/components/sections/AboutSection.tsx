import Image from "next/image";
import { ArrowUpRight, Link2 } from "lucide-react";
import { images } from "@/config/images";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";

const connections = [
  {
    index: "01",
    title: "Pelaku usaha",
    text: "Memahami konteks bisnis dan prioritas operasional.",
  },
  {
    index: "02",
    title: "Supplier",
    text: "Menghubungkan kebutuhan dengan sumber produk yang relevan.",
  },
  {
    index: "03",
    title: "Kebutuhan operasional",
    text: "Menemukan jalur pemenuhan yang sesuai dengan aktivitas usaha.",
  },
  {
    index: "04",
    title: "Pengembangan bisnis",
    text: "Mendukung kesiapan operasional untuk pertumbuhan berikutnya.",
  },
];

export function AboutSection() {
  return (
    <section id="tentang" className="section-shell bg-white" aria-labelledby="about-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Mengenal Boga Loka"
              title={
                <span id="about-heading">
                  Lebih dari Sekadar Penyedia Kebutuhan Bisnis Kuliner.
                </span>
              }
            />
          </Reveal>
          <Reveal delay={0.12}>
            <div className="lg:pb-2">
              <p className="max-w-2xl text-base leading-8 text-ink-soft sm:text-[1.0625rem]">
                Boga Loka hadir sebagai mitra bagi pelaku usaha kuliner dalam
                memenuhi berbagai kebutuhan operasional. Kami berupaya
                menghubungkan kebutuhan bisnis dengan produk, perlengkapan, dan
                solusi yang tepat agar pelaku usaha dapat lebih fokus
                mengembangkan bisnisnya.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[1.13fr_0.87fr] lg:gap-8">
          <Reveal y={32} className="relative">
            <ParallaxImage
              src={images.about.src}
              alt={images.about.alt}
              className="aspect-[4/3] w-full rounded-[1.6rem] bg-cream-deep sm:aspect-[16/10] sm:rounded-[2rem]"
              sizes="(max-width: 1024px) 100vw, 55vw"
              strength={18}
            />
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-cream/25 bg-forest-deep/65 px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.15em] text-cream backdrop-blur-md sm:left-6 sm:top-6">
              <Link2 className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              The connected partner
            </div>

            <div className="relative z-10 -mt-12 ml-4 w-[72%] max-w-[19rem] overflow-hidden rounded-[1.25rem] border-4 border-white bg-white shadow-card sm:-mt-16 sm:ml-8">
              <div className="relative aspect-[16/9]">
                <Image
                  src={images.aboutDetail.src}
                  alt={images.aboutDetail.alt}
                  fill
                  sizes="(max-width: 640px) 70vw, 300px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between bg-white px-4 py-3">
                <p className="font-display text-xs font-bold tracking-[-0.01em] text-forest">
                  Detail yang mendukung operasional
                </p>
                <ArrowUpRight className="h-3.5 w-3.5 text-orange-deep" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14} y={32}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.6rem] bg-forest p-6 text-cream sm:rounded-[2rem] sm:p-8 lg:p-9">
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-14 h-48 w-48 rounded-full border border-cream/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-forest-soft/40 blur-2xl"
              />

              <div className="relative">
                <p className="eyebrow text-orange">Ekosistem terhubung</p>
                <p className="mt-5 max-w-sm font-display text-[1.55rem] font-bold leading-[1.16] tracking-[-0.035em] sm:text-[1.9rem]">
                  Menghubungkan kebutuhan bisnis dengan solusi yang relevan.
                </p>
              </div>

              <ul className="relative mt-10 divide-y divide-cream/12 border-t border-cream/12">
                {connections.map((item) => (
                  <li key={item.index} className="group py-4">
                    <div className="flex gap-4">
                      <span className="pt-1 font-display text-xs font-bold tracking-[0.12em] text-cream/80">
                        {item.index}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold tracking-[-0.02em] text-cream">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[0.82rem] leading-6 text-cream/75">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
