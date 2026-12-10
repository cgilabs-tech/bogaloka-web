"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { navigation } from "@/config/navigation";
import {
  contactConfig,
  getWhatsAppLink,
  whatsappDefaultMessage,
} from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  active: string;
}

export function MobileNavigation({
  open,
  onClose,
  active,
}: MobileNavigationProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const resolveHref = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-[60] lg:hidden"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm"
            onClick={onClose}
            tabIndex={-1}
          />
          <motion.div
            ref={panelRef}
            className="absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col bg-cream px-6 pb-8 pt-6 shadow-2xl sm:px-8"
            initial={reduced ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? undefined : { x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup menu navigasi"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigasi mobile" className="mt-12 flex-1">
              <ul className="divide-y divide-forest/10 border-y border-forest/10">
                {navigation.map((item, index) => {
                  const isActive = active === item.href.replace("#", "");
                  return (
                    <li key={item.href}>
                      <a
                        href={resolveHref(item.href)}
                        onClick={() => {
                          trackEvent("navigation_click", {
                            label: item.label,
                            location: "mobile_menu",
                          });
                          onClose();
                        }}
                        className={cn(
                          "flex items-center justify-between py-5 font-display text-2xl font-bold tracking-[-0.03em]",
                          isActive ? "text-forest" : "text-charcoal/75",
                        )}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="text-[0.6rem] font-semibold tracking-[0.2em] text-orange-deep">
                            0{index + 1}
                          </span>
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-forest/35"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8 space-y-3">
              <a
                href={resolveHref("#kontak")}
                onClick={() => {
                  trackEvent("primary_cta_click", {
                    label: "Konsultasi Kebutuhan",
                    location: "mobile_menu",
                  });
                  onClose();
                }}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-forest px-5 text-sm font-bold text-cream"
              >
                Konsultasi Kebutuhan
              </a>
              <a
                href={getWhatsAppLink(whatsappDefaultMessage)}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => {
                  trackEvent("whatsapp_click", {
                    location: "mobile_menu",
                  });
                  onClose();
                }}
                className="flex min-h-12 w-full items-center justify-center rounded-full border border-forest/20 px-5 text-sm font-bold text-forest"
              >
                WhatsApp {contactConfig.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
