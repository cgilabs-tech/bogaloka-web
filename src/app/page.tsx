import type { Metadata } from "next";
import { faqs } from "@/config/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { BusinessSegmentsSection } from "@/components/sections/BusinessSegmentsSection";
import { SupplierSection } from "@/components/sections/SupplierSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Boga Loka | Mitra Kebutuhan Operasional Bisnis Kuliner",
  alternates: { canonical: "/" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <CategoriesSection />
        <WhyUsSection />
        <ProcessSection />
        <BusinessSegmentsSection />
        <SupplierSection />
        <FAQSection />
        <CTASection />
        <ContactSection />
      </main>
    </>
  );
}
