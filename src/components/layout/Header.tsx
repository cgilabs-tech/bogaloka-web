"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navigation } from "@/config/navigation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { MobileNavigation } from "./MobileNavigation";

const sectionIds = navigation.map((item) => item.href.replace("#", ""));

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-cream"
      >
        Lewati ke konten utama
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || open
            ? "border-b border-forest/10 bg-cream/92 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container>
          <div className="flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.25rem]">
            <Link
              href={isHome ? "#top" : "/"}
              className="rounded-md"
            >
              <Logo />
            </Link>

            <nav aria-label="Navigasi utama" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {navigation.map((item) => {
                  const isActive = active === item.href.replace("#", "");
                  return (
                    <li key={item.href}>
                      <a
                        href={resolveHref(item.href)}
                        onClick={() =>
                          trackEvent("navigation_click", {
                            label: item.label,
                            location: "header",
                          })
                        }
                        className={cn(
                          "link-underline py-2 font-display text-[0.8rem] font-semibold tracking-[-0.01em] transition-colors",
                          isActive
                            ? "text-forest"
                            : "text-charcoal/65 hover:text-forest",
                        )}
                        aria-current={isActive ? "true" : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5">
              <div className="hidden sm:block">
                <Button
                  href={resolveHref("#kontak")}
                  size="md"
                  onClick={() =>
                    trackEvent("primary_cta_click", {
                      label: "Konsultasi Kebutuhan",
                      location: "header",
                    })
                  }
                >
                  Konsultasi Kebutuhan
                </Button>
              </div>

              <button
                type="button"
                aria-label="Buka menu navigasi"
                aria-expanded={open}
                aria-controls="mobile-navigation"
                onClick={() => setOpen(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNavigation
        open={open}
        onClose={() => setOpen(false)}
        active={active}
      />
    </>
  );
}
