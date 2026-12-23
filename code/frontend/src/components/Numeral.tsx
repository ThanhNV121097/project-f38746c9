import type { ReactNode } from "react";

/**
 * A figure set large with its caption: the numerals of the peach band. A bare
 * number counts up to itself on a lively site (data-count); a figure written
 * with its currency stays as it is, since counting would drop its separators.
 */
export default function Numeral({ value, caption, count = true, className = "" }: {
  value: ReactNode;
  caption: ReactNode;
  count?: boolean;
  className?: string;
}) {
  return (
    <div className={`border-t border-ink/40 pt-4 ${className}`}>
      <p className="font-display text-[length:var(--size-numeral)] leading-none lining-nums tabular-nums">
        <span data-count={count ? "" : undefined}>{value}</span>
      </p>
      <p className="mt-3 max-w-[18ch] text-[length:var(--size-small)] leading-snug">{caption}</p>
    </div>
  );
}
