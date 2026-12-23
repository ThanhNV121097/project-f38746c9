import { useEffect, useRef } from "react";
import { atLeastLively, EASE, movement } from "../motion/level";

/** Day numbers 0..total-1, a week to a row. */
function inWeeks(total: number): number[][] {
  const weeks: number[][] = [];
  for (let d = 0; d < total; d += 7) weeks.push(Array.from({ length: Math.min(7, total - d) }, (_, i) => d + i));
  return weeks;
}

/**
 * The days a jar lasts, drawn as a length: one tick a day, a gap every seven,
 * so a jar of 16 days reads as two weeks and two days. The page is whole as it
 * stands; on a lively site the ticks fill one after another when the row
 * first enters the screen.
 */
export default function DayMeter({ days, label, className = "" }: { days: number; label: string; className?: string }) {
  const row = useRef<HTMLOListElement>(null);
  const total = Math.max(0, Math.min(70, Math.round(days)));

  useEffect(() => {
    const el = row.current;
    if (!el || !atLeastLively(movement())) return undefined;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      seen.disconnect();
      el.querySelectorAll<HTMLElement>("[data-tick]").forEach((tick, i) => {
        tick.animate(
          [{ backgroundColor: "var(--surface)", transform: "scaleY(0.4)" }, { backgroundColor: "var(--accent)", transform: "none" }],
          { duration: 420, delay: 180 + i * 38, easing: EASE, fill: "backwards" },
        );
      });
    }, { threshold: 0.8 });
    seen.observe(el);
    return () => { seen.disconnect(); };
  }, [total]);

  const weeks = inWeeks(total);
  return (
    <ol ref={row} role="img" aria-label={label} className={`flex flex-wrap items-end gap-x-3 gap-y-2 ${className}`}>
      {weeks.map((week, w) => (
        <li key={w} className="flex items-end gap-1">
          {week.map((d) => (
            <span key={d} data-tick="" className="block h-8 w-2 origin-bottom rounded-full bg-accent ring-1 ring-inset ring-ink/25" />
          ))}
        </li>
      ))}
    </ol>
  );
}
