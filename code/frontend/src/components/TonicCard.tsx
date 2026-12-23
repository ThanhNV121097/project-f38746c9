import { Link } from "react-router-dom";
import { T } from "../editable";
import ProductImage from "./ProductImage";
import { formatPrice } from "../lib/format";
import { inStock, needLabel, type Tonic } from "../lib/tonics";

/**
 * One jar as a card: its photograph (a second one under the pointer), what it
 * is for, its name, and the days and the price side by side. A jar that has
 * run out stays on the page with a pill saying so.
 */
export default function TonicCard({ tonic, large = false }: { tonic: Tonic; large?: boolean }) {
  const out = !inStock(tonic);
  return (
    <article data-record={`tonics:${tonic.id}`} data-testid={`tonic-card-${tonic.id}`} className="flex h-full flex-col">
      <Link to={`/tonics/${tonic.id}`} data-testid={`tonic-link-${tonic.id}`} className="group flex h-full flex-col">
        <div data-tilt="" className="relative">
          <ProductImage src={tonic.image} hover={tonic.image_back} alt={tonic.name} aspect="4/3"
            slot={`/images/tonic-${tonic.id}.webp`}
            sizes={large ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"} />
          {out && (
            <span className="absolute left-4 top-4 inline-flex h-8 items-center rounded-full bg-ink px-3 text-[length:var(--size-small)] font-medium text-surface">
              <T k="card.out" />
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 pt-5">
          <p className="text-[length:var(--size-small)] uppercase tracking-[0.12em] text-ink-soft">{needLabel(tonic.need)}</p>
          <h3 className="line-clamp-2 min-w-0 break-words text-xl leading-[1.1] sm:text-[length:var(--size-h3)] decoration-1 underline-offset-4 group-hover:underline">{tonic.name}</h3>
          <p className="line-clamp-2 text-sm text-ink-soft">{large ? tonic.summary : tonic.purpose}</p>
          <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-4">
            <p className="text-sm text-ink-soft">
              <span className="tabular-nums text-ink">{tonic.days}</span>{" "}
              <T k={tonic.days === 1 ? "units.day" : "units.days"} />
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{tonic.jar}</span>
            </p>
            <p className="font-display text-[length:var(--size-h3)] leading-none lining-nums tabular-nums text-right">{formatPrice(tonic.price)}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
