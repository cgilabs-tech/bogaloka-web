import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-cream hover:bg-forest-deep shadow-[0_14px_30px_-18px_rgba(23,75,56,0.8)]",
  secondary:
    "border border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-cream",
  light:
    "bg-cream text-forest hover:bg-orange hover:text-forest-deep shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)]",
  "outline-light":
    "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-forest",
  ghost: "text-forest hover:text-orange-deep",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.82rem]",
  lg: "min-h-[3.35rem] px-6 text-[0.88rem]",
};

interface CommonProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  withArrow?: boolean;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    withArrow = false,
  } = props;

  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-full font-display font-bold tracking-[-0.01em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-55",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external, onClick } = props;
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noreferrer noopener"
          onClick={onClick}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  const {
    children: _children,
    variant: _variant,
    size: _size,
    className: _className,
    withArrow: _withArrow,
    ...buttonProps
  } = props as ButtonAsButton;

  return (
    <button className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
