import { cn } from "@/lib/utils";

/**
 * PROVISIONAL BRAND ASSET
 * The connected B/L monogram is a development placeholder.
 * Replace the mark and wordmark after official brand approval.
 */
interface LogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
  markClassName?: string;
}

export function Logo({
  tone = "dark",
  compact = false,
  className,
  markClassName,
}: LogoProps) {
  const textColor = tone === "light" ? "text-cream" : "text-forest";
  const markColor = tone === "light" ? "#F5F0E6" : "#174B38";

  return (
    <span
      className={cn("inline-flex items-center gap-2.5", textColor, className)}
    >
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        className={cn("h-9 w-9 shrink-0", markClassName)}
      >
        <path
          d="M9 7v34"
          stroke={markColor}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M10 8h11.5a8 8 0 0 1 0 16H10"
          fill="none"
          stroke={markColor}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M10 24h14a8 8 0 0 1 0 16H10"
          fill="none"
          stroke={markColor}
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M31 40h10"
          stroke="#E8A04A"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <circle cx="37" cy="13" r="4.5" fill="#E8A04A" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap font-display text-[1.35rem] font-extrabold tracking-[-0.045em]">
            Boga Loka
          </span>
          <span
            className={cn(
              "mt-1 whitespace-nowrap text-[0.625rem] font-bold uppercase tracking-[0.2em]",
              tone === "light" ? "text-cream/75" : "text-forest/75",
            )}
          >
            F&B Business Partner
          </span>
        </span>
      )}
    </span>
  );
}
