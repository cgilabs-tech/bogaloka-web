import { cn } from "@/lib/utils";

export function StaggerContainer({
  children,
  className,
  amount = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <div className={cn("content-stagger", className)} data-reveal-amount={amount}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("content-stagger-item", className)}>
      {children}
    </div>
  );
}
