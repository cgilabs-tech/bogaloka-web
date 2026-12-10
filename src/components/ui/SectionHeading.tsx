import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  titleClassName?: string;
  descriptionClassName?: string;
  className?: string;
  as?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  titleClassName,
  descriptionClassName,
  className,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow mb-5",
            align === "center" && "justify-center",
            tone === "light" ? "text-orange" : "text-forest-soft",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={cn(
          "font-display text-[clamp(2.15rem,4.6vw,4.1rem)] font-extrabold leading-[1.02] tracking-[-0.05em]",
          tone === "light" ? "text-cream" : "text-forest",
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-6 text-base leading-8 sm:text-[1.0625rem]",
            tone === "light" ? "text-cream/70" : "text-ink-soft",
            align === "center" && "mx-auto",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
