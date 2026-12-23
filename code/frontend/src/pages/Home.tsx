import { Link } from "react-router-dom";
import { T, useContent } from "../editable";
import { useCollection } from "../data";
import { Picture } from "../picture";
import { SplitHeading } from "../motion";
import { usePageMeta } from "../seo";
import { formatPrice } from "../lib/format";
import { inStock, summarize, type Tonic } from "../lib/tonics";
import ContactBand from "../components/ContactBand";
import Icon from "../components/Icon";
import Numeral from "../components/Numeral";
import Pill from "../components/Pill";
import TonicCard from "../components/TonicCard";

/** A photograph tile of the hero's cluster: radius 20, the picture drifting inside it. */
function Tile({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`relative overflow-hidden rounded bg-wash ${className}`}>
      <Picture src={src} alt={alt} motion="parallax" loading="eager" className="absolute inset-0 h-full w-full object-cover" />
    </div>
  );
}

export default function Home() {
  usePageMeta("site.title", "site.description");
  const tonics = useCollection<Tonic>("tonics", { sort: "position", pageSize: 50 }).items;
  const figures = summarize(tonics);
  const tiles = useContent<{ jar: string; cup: string; herbs: string }>("hero.alts");
  const lines = useContent<string[]>("hero.tile.lines");
  const herbs = tonics.filter((t) => t.need !== "all");
  return (
    <>
      <section className="overflow-x-clip">
        <div className="mx-auto max-w-page px-[var(--gutter)] pb-16 pt-6 lg:pb-20 lg:pt-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col justify-between gap-10 lg:py-2">
            <div>
              <SplitHeading k="hero.headline" as="h1" className="text-[length:var(--size-h1)] leading-[1.1]" />
              <T k="hero.sub" as="p" className="mt-6 max-w-[40ch] text-ink-soft" />
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Pill to="/tonics" end="arrow" extra={{ "data-magnetic": true, "data-testid": "hero-cta" }}><T k="hero.cta.label" /></Pill>
              <Link to="/contact" className="inline-flex items-center gap-2 text-sm underline decoration-1 underline-offset-4">
                <Icon name="chat" size={16} /><T k="hero.secondary" />
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="grid h-[340px] grid-cols-12 grid-rows-2 gap-3 sm:h-[420px] sm:gap-4 lg:h-[576px] lg:grid-rows-[200px_1fr_1fr]">
              <Tile src="/images/hero-jar.webp" alt={tiles.jar} className="col-span-7 lg:col-span-8 lg:col-start-1 lg:row-span-3 lg:row-start-1" />
              <div className="col-span-5 flex min-w-0 flex-col justify-between rounded bg-accent-soft p-3 sm:p-6 lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:p-5">
                <Icon name="spark" size={26} />
                <div>
                  <T k="hero.tile.title" as="p" className="font-display text-base leading-tight sm:text-2xl lg:text-xl" />
                  <ul className="mt-3 hidden flex-col gap-1 text-[length:var(--size-small)] sm:flex">
                    {lines.map((_, i) => (
                      <li key={i} className="flex items-center gap-2"><Icon name="check" size={14} /><T k={`hero.tile.lines.${i}`} /></li>
                    ))}
                  </ul>
                </div>
              </div>
              <Tile src="/images/hero-cup.webp" alt={tiles.cup} className="col-span-5 lg:col-span-4 lg:col-start-9 lg:row-start-2" />
              <Tile src="/images/hero-herbs.webp" alt={tiles.herbs} className="col-span-7 lg:col-span-4 lg:col-start-9 lg:row-start-3" />
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-line pt-6 lg:mt-10">
          <T k="herbs.label" as="p" className="text-[length:var(--size-small)] uppercase tracking-[0.14em] text-ink-soft" />
          <ul className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3 font-display text-2xl text-ink-soft">
            {herbs.map((t) => (
              <li key={t.id}><Link to={`/tonics/${t.id}`} className="transition-colors hover:text-ink">{t.name}</Link></li>
            ))}
          </ul>
        </div>
        </div>
      </section>

      <section className="bg-accent text-accent-ink">
        <div className="mx-auto grid max-w-page items-end gap-12 px-[var(--gutter)] py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
          <T k="band.statement" as="p" className="max-w-[26ch] font-display text-[length:var(--size-statement)] leading-[1.2]" />
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <Numeral value={figures.count} caption={<T k="figures.count" />} />
            <Numeral value={figures.longest} caption={<T k="figures.longest" />} />
            <Numeral value={figures.inStock} caption={<T k="figures.stock" />} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-page px-[var(--gutter)] py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <T k="six.heading" as="h2" className="text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="six.line" as="p" className="mt-4 max-w-[52ch] text-ink-soft" />
          </div>
          <Pill to="/tonics" kind="line" end="arrow"><T k="six.all" /></Pill>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {tonics.map((t) => <TonicCard key={t.id} tonic={t} />)}
        </div>
      </section>

      <section className="bg-band text-band-ink">
        <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <T k="need.heading" as="h2" className="max-w-[14ch] text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="need.line" as="p" className="mt-6 max-w-[40ch]" />
            <Pill to="/contact" icon="chat" className="mt-8"><T k="nav.cta.label" /></Pill>
          </div>
          <ol className="border-b border-ink lg:col-span-7">
            {tonics.map((t, i) => (
              <li key={t.id} className="border-t border-ink" data-record={`tonics:${t.id}`}>
                <Link to={`/tonics/${t.id}`} className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 py-5">
                  <span className="text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0">
                    <span className="block font-display text-[length:var(--size-h3)] leading-tight group-hover:underline">{t.purpose}</span>
                    <span className="mt-1 block text-sm">
                      {t.name}
                      {!inStock(t) && <>{" · "}<T k="card.out" /></>}
                    </span>
                  </span>
                  <span className="text-right text-sm tabular-nums">
                    <span className="block">{t.days} <T k={t.days === 1 ? "units.day" : "units.days"} /></span>
                    <span className="block font-medium">{formatPrice(t.price)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
