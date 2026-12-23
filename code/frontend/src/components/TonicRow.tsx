import { Link } from "react-router-dom";
import { T, useContent } from "../editable";
import { formatPrice } from "../lib/format";
import { inStock, needLabel, pricePerDay, type Tonic } from "../lib/tonics";
import DayMeter from "./DayMeter";
import Pill from "./Pill";
import ProductImage from "./ProductImage";

/**
 * One jar on the list: a large photograph beside its figures — what it is
 * for, days, size, price and what a day costs — so the six can be read down
 * one column and compared without opening any of them.
 */
export default function TonicRow({ tonic }: { tonic: Tonic }) {
  const out = !inStock(tonic);
  const dayWord = useContent<string>(tonic.days === 1 ? "units.day" : "units.days");
  const perDay = pricePerDay(tonic.price, tonic.days);
  const figure = "font-display text-[length:var(--size-figure)] leading-none lining-nums tabular-nums";
  const caption = "text-[length:var(--size-small)] text-ink-soft";
  return (
    <article data-record={`tonics:${tonic.id}`} data-testid={`tonic-card-${tonic.id}`}
      className="grid items-center gap-6 border-t border-line py-8 first:border-t-0 lg:grid-cols-12 lg:gap-12">
      <Link to={`/tonics/${tonic.id}`} tabIndex={-1} aria-hidden="true" className="relative block lg:col-span-5">
        <div data-tilt="" className="relative">
          <ProductImage src={tonic.image} hover={tonic.image_back} alt="" aspect="4/3" slot={`/images/tonic-${tonic.id}.webp`}
            sizes="(min-width: 1024px) 440px, 100vw" />
          {out && (
            <span className="absolute left-4 top-4 inline-flex h-8 items-center rounded-full bg-ink px-3 text-[length:var(--size-small)] font-medium text-surface">
              <T k="card.out" />
            </span>
          )}
        </div>
      </Link>
      <div className="min-w-0 lg:col-span-7">
        <p className="text-[length:var(--size-small)] uppercase tracking-[0.12em] text-ink-soft">{needLabel(tonic.need)}</p>
        <h2 className="mt-2 break-words text-[length:var(--size-statement)] leading-[1.1]">
          <Link to={`/tonics/${tonic.id}`} data-testid={`tonic-link-${tonic.id}`} className="underline-offset-4 hover:underline">{tonic.name}</Link>
        </h2>
        <p className="mt-2 text-lg">{tonic.purpose}</p>
        <p className="mt-2 max-w-[48ch] text-ink-soft">{tonic.summary}</p>
        <dl className="mt-6 flex items-end justify-between gap-x-4 border-t border-ink pt-4">
          <div className="flex flex-col-reverse gap-2">
            <dt className={caption}><T k="pages.tonic.fig.days" /></dt>
            <dd className={figure}>{tonic.days}</dd>
          </div>
          <div className="flex flex-col-reverse gap-2">
            <dt className={caption}><T k="pages.tonic.fig.jar" /></dt>
            <dd className={figure}>{tonic.jar}</dd>
          </div>
          <div className="flex flex-col-reverse gap-2 text-right">
            <dt className={`${caption} tabular-nums`}>{formatPrice(perDay)} <T k="pages.tonics.a_day" /></dt>
            <dd className={figure}>{formatPrice(tonic.price)}</dd>
          </div>
        </dl>
        <DayMeter days={tonic.days} label={`${tonic.days} ${dayWord}`} className="mt-5" />
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Pill to={`/tonics/${tonic.id}`} end="arrow"><T k="pages.tonics.open" /></Pill>
          <Pill to={`/contact?tonic=${tonic.id}`} kind="line" icon="chat"><T k={out ? "pages.tonic.waitlist" : "pages.tonic.order"} /></Pill>
        </div>
      </div>
    </article>
  );
}
