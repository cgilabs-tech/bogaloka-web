import { MessageCircle } from "lucide-react";
import {
  contactConfig,
  getWhatsAppLink,
  whatsappDefaultMessage,
} from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/animations/Reveal";

export function FAQSection() {
  return (
    <section id="faq" className="section-shell bg-cream" aria-labelledby="faq-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="FAQ"
                title={
                  <span id="faq-heading">
                    Pertanyaan yang Sering Diajukan
                  </span>
                }
                description="Beberapa hal yang perlu diketahui sebelum memulai diskusi kebutuhan bersama Boga Loka."
              />
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-9 rounded-[1.25rem] border border-forest/12 bg-white p-5 sm:p-6">
                <p className="font-display text-base font-bold tracking-[-0.02em] text-forest">
                  Belum menemukan jawaban?
                </p>
                <p className="mt-2 text-[0.8rem] leading-6 text-ink-soft">
                  Sampaikan pertanyaan Anda langsung kepada tim Boga Loka.
                </p>
                <a
                  href={getWhatsAppLink(whatsappDefaultMessage)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 text-[0.76rem] font-bold text-cream transition-colors hover:bg-forest-deep"
                >
                  <MessageCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                  WhatsApp {contactConfig.whatsappDisplay}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <FAQAccordion />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
