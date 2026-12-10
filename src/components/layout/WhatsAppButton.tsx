"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import {
  getWhatsAppLink,
  whatsappDefaultMessage,
} from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton() {
  const [obscured, setObscured] = useState(false);

  useEffect(() => {
    const targets = [
      document.getElementById("kontak"),
      document.querySelector("footer"),
    ].filter((target): target is HTMLElement => Boolean(target));

    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setObscured(visible.size > 0);
    });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hidden md:block">
      <a
        href={getWhatsAppLink(whatsappDefaultMessage)}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Hubungi Boga Loka melalui WhatsApp"
        aria-hidden={obscured}
        tabIndex={obscured ? -1 : undefined}
        onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
        className={`group fixed bottom-7 right-7 z-40 inline-flex h-13 min-h-[3.25rem] items-center gap-2 rounded-full bg-forest px-4 text-cream shadow-[0_18px_45px_-16px_rgba(15,53,39,0.85)] transition-all duration-300 hover:bg-forest-deep ${
          obscured
            ? "pointer-events-none translate-y-3 opacity-0"
            : "opacity-100"
        }`}
      >
        <MessageCircle className="h-5 w-5 text-orange" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:max-w-[10rem]">
          Chat WhatsApp
        </span>
      </a>
    </div>
  );
}
