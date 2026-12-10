import { needCategories, needCategoryGroups } from "@/config/content";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrackedButton } from "@/components/ui/TrackedButton";
import { CategoryTabs } from "@/components/sections/CategoryTabs";
import { Reveal } from "@/components/animations/Reveal";

export function CategoriesSection() {
  return (
    <section
      id="kategori"
      className="section-shell bg-white"
      aria-labelledby="categories-heading"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Kategori Kebutuhan"
              title={
                <span id="categories-heading">
                  Temukan Kebutuhan Operasional Bisnis Anda
                </span>
              }
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:pb-2">
            <TrackedButton
              href="#kontak"
              event="primary_cta_click"
              label="Tanyakan Kebutuhan Produk"
              location="category_header"
              variant="secondary"
              withArrow
            >
              Tanyakan Kebutuhan Produk
            </TrackedButton>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-12 lg:mt-14">
            <CategoryTabs
              groups={needCategoryGroups}
              categories={needCategories}
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl text-sm leading-6 text-ink-soft">
            Kategori di atas merupakan jalur konsultasi kebutuhan, bukan
            konfirmasi ketersediaan produk. Detail produk, harga, dan
            ketersediaan akan dikonfirmasi bersama.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
