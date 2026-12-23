import type { ReactNode } from "react";

/**
 * A figure set large with its caption: the numerals of the peach band. The
 * number counts up to itself on a lively site (data-count).
 */
export default function Numeral({ value, caption, className = "" }: { value: ReactNode; caption: ReactNode; className?: string }) {
  return (
    <div className={`border-t border-ink/40 pt-4 ${className}`}>
      <p className="font-display text-[length:var(--size-numeral)] leading-none lining-nums tabular-nums">
        <span data-count="">{value}</span>
      </p>
      <p className="mt-3 max-w-[18ch] text-[length:var(--size-small)] leading-snug">{caption}</p>
    </div>
  );
}
