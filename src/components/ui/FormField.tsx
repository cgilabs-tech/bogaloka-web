import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({
  id,
  label,
  required = false,
  optional = false,
  error,
  hint,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline gap-1.5 font-display text-[0.8rem] font-bold tracking-[-0.01em] text-forest"
      >
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="text-orange-deep">
              *
            </span>
            <span className="sr-only">(wajib)</span>
          </>
        )}
        {optional && (
          <span className="font-sans text-xs font-medium text-ink-soft">
            (opsional)
          </span>
        )}
      </label>

      {children}

      {hint && (
        <p id={`${id}-hint`} className="text-xs leading-5 text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-xs font-semibold leading-5 text-[#A63E31]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function describedBy(
  id: string,
  error?: string,
  hint?: string,
): string | undefined {
  const ids = [];
  if (hint) ids.push(`${id}-hint`);
  if (error) ids.push(`${id}-error`);
  return ids.length ? ids.join(" ") : undefined;
}
