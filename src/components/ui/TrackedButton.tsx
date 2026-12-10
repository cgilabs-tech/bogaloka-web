"use client";

import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import type { AnalyticsEvent } from "@/types";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "light"
  | "outline-light"
  | "ghost";

interface TrackedButtonProps {
  href: string;
  children: React.ReactNode;
  event: AnalyticsEvent;
  label?: string;
  location: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  className?: string;
  withArrow?: boolean;
}

export function TrackedButton({
  href,
  children,
  event,
  label,
  location,
  variant,
  size,
  className,
  withArrow,
}: TrackedButtonProps) {
  return (
    <Button
      href={href}
      variant={variant}
      size={size}
      className={className}
      withArrow={withArrow}
      onClick={() => trackEvent(event, { label, location })}
    >
      {children}
    </Button>
  );
}
