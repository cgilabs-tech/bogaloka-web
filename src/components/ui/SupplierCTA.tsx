"use client";

import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import {
  scrollToContact,
  selectInquiryType,
} from "@/lib/inquiry-events";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "light"
  | "outline-light"
  | "ghost";

interface SupplierCTAProps {
  children: React.ReactNode;
  location: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
  withArrow?: boolean;
}

export function SupplierCTA({
  children,
  location,
  variant,
  size,
  className,
  withArrow,
}: SupplierCTAProps) {
  const handleClick = () => {
    trackEvent("supplier_cta_click", {
      label: "Ajukan Kerja Sama Supplier",
      location,
    });
    selectInquiryType("supplier");
    scrollToContact();
  };

  return (
    <Button
      href="#kontak"
      variant={variant}
      size={size}
      className={className}
      withArrow={withArrow}
      onClick={handleClick}
    >
      {children}
    </Button>
  );
}
