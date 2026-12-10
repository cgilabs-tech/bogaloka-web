"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { NeedCategory } from "@/types";
import { trackEvent } from "@/lib/analytics";
import {
  preselectCategory,
  scrollToContact,
} from "@/lib/inquiry-events";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  category: NeedCategory;
  index: number;
  className?: string;
}

export function CategoryCard({ category, index, className }: CategoryCardProps) {
  const handleClick = () => {
    trackEvent("primary_cta_click", {
      label: category.label,
      location: "category_grid",
    });
    preselectCategory(category.inquiryValue, {
      inquiryType: "merchant",
      note: `Saya ingin mendiskusikan kebutuhan kategori ${category.label}.`,
    });
    scrollToContact();
  };

  return (
    <div
      className={cn(
        "group relative min-h-[18rem] overflow-hidden rounded-[1.35rem] bg-forest-deep shadow-card ring-1 ring-transparent transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-soft hover:ring-orange/40 focus-within:-translate-y-1 focus-within:ring-orange/40 sm:min-h-[21rem] sm:rounded-[1.6rem]",
        className,
      )}
    >
      <Image
        src={category.image}
        alt={category.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] group-focus-within:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/30 to-forest-deep/5 transition-all duration-500 group-hover:from-forest-deep group-hover:via-forest-deep/80 group-focus-within:from-forest-deep group-focus-within:via-forest-deep/80" />
      <div className="absolute inset-0 bg-forest-deep/0 transition-colors duration-500 group-hover:bg-forest-deep/45 group-focus-within:bg-forest-deep/45" />
      <div className="absolute inset-0 border border-cream/10" />

      <div className="relative flex h-full min-h-[18rem] flex-col justify-between p-5 text-cream sm:min-h-[21rem] sm:p-6">
        <div className="flex items-start justify-between">
          <span className="font-display text-[0.62rem] font-bold tracking-[0.18em] text-cream/65 transition-all duration-500 ease-out group-hover:text-[1.5rem] group-hover:font-extrabold group-hover:leading-tight group-hover:tracking-[-0.04em] group-hover:text-orange group-focus-within:text-[1.5rem] group-focus-within:text-orange sm:group-hover:text-[1.7rem]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={handleClick}
            aria-label={`Konsultasikan kategori ${category.label}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 bg-cream/5 backdrop-blur-sm transition-all duration-300 hover:rotate-45 hover:border-orange hover:bg-orange hover:text-forest-deep focus-visible:rotate-45 focus-visible:border-orange focus-visible:bg-orange focus-visible:text-forest-deep focus-visible:outline-none"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div>
          <h3 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.04em] transition-transform duration-500 ease-out group-hover:-translate-y-0.5 sm:text-[1.7rem]">
            {category.label}
          </h3>
          <p className="mt-2 max-w-[20rem] text-[0.78rem] leading-6 text-cream/65 transition-colors duration-500 group-hover:text-cream/85">
            {category.description}
          </p>
          <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <div className="mt-3 border-l-2 border-orange/70 pl-3 opacity-0 transition-opacity delay-75 duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                <p className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-orange">
                  Produk
                </p>
                <p className="mt-1.5 max-w-[20rem] text-[0.78rem] font-medium leading-5 text-cream/90">
                  {category.examples.join(" · ")}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClick}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-orange opacity-0 transition-opacity delay-100 duration-300 hover:underline group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:underline"
              >
                Konsultasikan kategori
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
