import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { footerNavigation } from "@/config/navigation";
import {
  contactConfig,
  getWhatsAppLink,
  siteConfig,
} from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep pb-8 pt-20 text-cream">
      <Container>
        <div className="grid gap-12 border-b border-cream/12 pb-14 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1.1fr] lg:gap-8">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-sm leading-7 text-cream/60">
              Mitra bisnis untuk kebutuhan bahan baku, peralatan,
              perlengkapan, dan software bisnis usaha kuliner yang sedang
              bertumbuh.
            </p>
            <p className="mt-5 font-display text-sm font-semibold italic text-orange/85">
              {siteConfig.taglineEn}
            </p>
            <div className="mt-7 flex gap-2.5">
              <a
                href={contactConfig.instagram}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram Boga Loka (placeholder)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-orange hover:text-orange"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={contactConfig.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn Boga Loka (placeholder)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition-colors hover:border-orange hover:text-orange"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-cream/75">
              Perusahaan
            </h2>
            <ul className="mt-5 space-y-3">
              {footerNavigation.main.map((item) => (
                <li key={item.href}>
                  <a
                    href={`/${item.href}`}
                    className="link-underline text-sm text-cream/70 hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Solusi Boga Loka">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-cream/75">
              Solusi
            </h2>
            <ul className="mt-5 space-y-3">
              {footerNavigation.solutions.map((item) => (
                <li key={item.label}>
                  <a
                    href={`/${item.href}`}
                    className="link-underline text-sm text-cream/70 hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-cream/75">
              Terhubung
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li>
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="flex items-start gap-3 hover:text-cream"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange/80" aria-hidden="true" />
                  {contactConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-3 hover:text-cream"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange/80" aria-hidden="true" />
                  {contactConfig.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange/80" aria-hidden="true" />
                <span>
                  {contactConfig.address}
                  <span className="mt-1 block text-xs text-cream/70">
                    {contactConfig.serviceArea}
                  </span>
                </span>
              </li>
            </ul>

            <div className="mt-7 space-y-2.5">
              <a
                href="/#kontak"
                className="flex min-h-11 items-center justify-center rounded-full bg-orange px-5 text-xs font-bold text-forest-deep transition-colors hover:bg-cream"
              >
                Konsultasi Merchant
              </a>
              <a
                href="/#supplier"
                className="flex min-h-11 items-center justify-center rounded-full border border-cream/20 px-5 text-xs font-bold text-cream transition-colors hover:border-cream"
              >
                Ajukan Kerja Sama Supplier
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. Seluruh hak dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="rounded-full border border-cream/25 px-2.5 py-1 text-xs uppercase tracking-[0.1em] text-cream/70">
              Informasi kontak placeholder
            </span>
            <Link
              href="/privacy-policy"
              className="link-underline hover:text-cream"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
