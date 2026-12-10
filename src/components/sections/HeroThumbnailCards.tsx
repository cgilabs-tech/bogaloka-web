"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { images } from "@/config/images";

interface ThumbnailCard {
  label: string;
  src: string;
  alt: string;
  /** Absolute positioning classes (must not overlap each other). */
  position: string;
  /** Which responsive breakpoints reveal the card. */
  visibility: string;
  aspect: string;
  dotClass: string;
  sizes: string;
}

const cards: ThumbnailCard[] = [
  {
    label: "Bahan segar",
    src: images.heroIngredients.src,
    alt: images.heroIngredients.alt,
    position: "-left-2 -top-5 lg:-left-8",
    visibility: "hidden sm:block",
    aspect: "aspect-square",
    dotClass: "bg-orange",
    sizes: "180px",
  },
  {
    label: "Software & Teknologi Bisnis",
    src: images.digital.src,
    alt: images.digital.alt,
    position: "-left-4 top-[30%] sm:-left-6 lg:-left-12",
    visibility: "hidden sm:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-orange",
    sizes: "(max-width: 1024px) 150px, 176px",
  },
  {
    label: "Peralatan",
    src: images.heroEquipment.src,
    alt: images.heroEquipment.alt,
    position: "-right-2 bottom-28 xl:-right-7",
    visibility: "hidden lg:block",
    aspect: "aspect-[4/3]",
    dotClass: "bg-forest",
    sizes: "160px",
  },
  {
    label: "Kemasan & Packaging",
    src: images.categoryPackaging.src,
    alt: images.categoryPackaging.alt,
    position: "left-[calc(50%-4rem)] top-2 lg:left-[calc(50%-4.25rem)]",
    visibility: "hidden lg:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-orange",
    sizes: "160px",
  },
  {
    label: "Supplier",
    src: images.supplier.src,
    alt: images.supplier.alt,
    position: "-left-2 top-[58%] lg:-left-8",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-forest",
    sizes: "160px",
  },
  {
    label: "Kemitraan",
    src: images.contact.src,
    alt: images.contact.alt,
    position: "-right-2 top-[15%] xl:-right-10",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-orange",
    sizes: "160px",
  },
  {
    label: "Tableware",
    src: images.categoryServing.src,
    alt: "Perlengkapan penyajian dan tableware untuk restoran dan katering",
    position: "-right-[1.3rem] top-[42%] xl:-right-[1.55rem]",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-forest",
    sizes: "160px",
  },
  {
    label: "Bumbu & Rempah",
    src: images.categoryFood.src,
    alt: "Beragam bumbu dan rempah untuk kebutuhan dapur profesional",
    position: "left-[18%] bottom-[15.6rem]",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-orange",
    sizes: "160px",
  },
  {
    label: "Minuman & Kopi",
    src: images.categoryBeverage.src,
    alt: images.categoryBeverage.alt,
    position: "right-[22%] top-[38%]",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-forest",
    sizes: "160px",
  },
  {
    label: "Pembayaran & Kasir (POS)",
    src: images.categoryOperations.src,
    alt: "Sistem pembayaran dan kasir (POS) untuk operasional bisnis kuliner",
    position: "-bottom-10 left-[calc(65%-4rem)] lg:left-[calc(65%-4.25rem)]",
    visibility: "hidden xl:block",
    aspect: "aspect-[3/2]",
    dotClass: "bg-orange",
    sizes: "160px",
  },
];

const CYCLE_SIZE = 3;
const INTERVAL_MS = 3500;

function pickRandom(count: number, total: number) {
  const indices = Array.from({ length: total }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return new Set(indices.slice(0, count));
}

export function HeroThumbnailCards() {
  const [visible, setVisible] = useState<Set<number>>(
    () => new Set(Array.from({ length: CYCLE_SIZE }, (_, i) => i)),
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setVisible(new Set(cards.map((_, i) => i)));
      return;
    }

    setVisible(pickRandom(CYCLE_SIZE, cards.length));

    const timer = window.setInterval(() => {
      setVisible(pickRandom(CYCLE_SIZE, cards.length));
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={false}
          animate={{
            opacity: visible.has(index) ? 1 : 0,
            scale: visible.has(index) ? 1 : 0.94,
            y: visible.has(index) ? 0 : 8,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden={!visible.has(index)}
          className={`absolute w-[7rem] overflow-hidden rounded-2xl border-4 border-cream bg-white shadow-card sm:w-[8rem] lg:w-[8.5rem] ${card.position} ${card.visibility}`}
          style={{ pointerEvents: visible.has(index) ? "auto" : "none" }}
        >
          <div className={`relative ${card.aspect}`}>
            <Image
              src={card.src}
              alt={card.alt}
              fill
              sizes={card.sizes}
              className="object-cover"
            />
          </div>
          <div className="flex items-center gap-2 px-3 py-2.5">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${card.dotClass}`} />
            <p className="text-[0.6rem] font-bold uppercase leading-tight tracking-[0.1em] text-forest">
              {card.label}
            </p>
          </div>
        </motion.div>
      ))}
    </>
  );
}
