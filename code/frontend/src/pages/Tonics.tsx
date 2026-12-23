import { Link } from "react-router-dom";
import { T, useContent } from "../editable";
import { useCollection } from "../data";
import { usePageMeta } from "../seo";
import { useTableQuery } from "../lib/table";
import { formatPrice } from "../lib/format";
import { countByNeed, inStock, needOptions, pricePerDay, type Tonic } from "../lib/tonics";
import Numeral from "../components/Numeral";
import ContactBand from "../components/ContactBand";
import Icon from "../components/Icon";
import TonicRow from "../components/TonicRow";

const pill = "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors";

export default function Tonics() {
  usePageMeta("pages.tonics.title", "pages.tonics.description");
  const q = useTableQuery({ sort: "position" });
  const need = q.get("need");
  const onlyInStock = q.get("stock") === "in_stock";
  const everything = useCollection<Tonic>("tonics", { sort: "position", pageSize: 50 }).items;
  const found = useCollection<Tonic>("tonics", {
    sort: "position", pageSize: 50,
    where: { need: need || undefined, stock: onlyInStock ? "in_stock" : undefined },
  });
  const counts = countByNeed(everything);
  const tableLabel = useContent<string>("pages.tonics.table");
  const filterLabel = useContent<string>("pages.tonics.filter");
  return (
    <>
      <section className="mx-auto max-w-page px-[var(--gutter)] pb-16 pt-6 lg:pb-24 lg:pt-10">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <T k="pages.tonics.heading" as="h1" className="text-[length:var(--size-h1)] leading-[1.1]" />
            <T k="pages.tonics.lede" as="p" className="mt-6 max-w-[52ch] text-ink-soft" />
          </div>
          <div className="grid grid-cols-2 gap-6 rounded bg-accent-soft p-6 lg:col-span-5" aria-live="polite">
            <Numeral value={found.total} caption={<T k={found.total === 1 ? "pages.tonics.shown_one" : "pages.tonics.shown"} />} />
            <Numeral value={found.items.filter(inStock).length} caption={<T k="figures.stock" />} />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2" role="group" aria-label={filterLabel}>
          <button type="button" data-testid="need-all" aria-pressed={!need} onClick={() => q.set("need", "")}
            className={`${pill} ${!need ? "border-ink bg-ink text-surface" : "border-line bg-surface hover:border-ink"}`}>
            <T k="pages.tonics.all" /> <span className="tabular-nums opacity-70">{everything.length}</span>
          </button>
          {needOptions().filter((o) => (counts[o.value] ?? 0) > 0).map((o) => (
            <button key={o.value} type="button" data-testid={`need-${o.value}`} aria-pressed={need === o.value}
              onClick={() => q.set("need", need === o.value ? "" : o.value)}
              className={`${pill} ${need === o.value ? "border-ink bg-ink text-surface" : "border-line bg-surface hover:border-ink"}`}>
              {o.label} <span className="tabular-nums opacity-70">{counts[o.value]}</span>
            </button>
          ))}
          <span className="mx-2 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />
          <button type="button" data-testid="stock-filter" aria-pressed={onlyInStock} onClick={() => q.set("stock", onlyInStock ? "" : "in_stock")}
            className={`${pill} ${onlyInStock ? "border-ink bg-ink text-surface" : "border-line bg-surface hover:border-ink"}`}>
            <Icon name="check" size={16} /><T k="pages.tonics.in_stock" />
          </button>
        </div>

        {found.items.length === 0 ? (
          <div className="mt-12 rounded bg-surface p-8">
            <T k="pages.tonics.empty" as="p" className="max-w-[44ch]" />
            <button type="button" onClick={q.clear} className="mt-4 inline-flex items-center gap-2 text-sm underline underline-offset-4"><Icon name="filter" size={16} /><T k="pages.tonics.clear" /></button>
          </div>
        ) : (
          <div className="mt-10 border-b border-line">
            {found.items.map((t) => <TonicRow key={t.id} tonic={t} />)}
          </div>
        )}
      </section>

      <section className="bg-band text-band-ink">
        <div className="mx-auto max-w-page px-[var(--gutter)] py-16 lg:py-24">
          <T k="pages.tonics.compare" as="h2" className="max-w-[16ch] text-[length:var(--size-h2)] leading-[1.1]" />
          <T k="pages.tonics.compare_line" as="p" className="mt-6 max-w-[52ch]" />
          <div className="mt-12 overflow-x-auto">
            <table aria-label={tableLabel} className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink text-[length:var(--size-small)] uppercase tracking-[0.12em]">
                  <th scope="col" className="py-3 pr-4 font-medium"><T k="pages.tonics.col.tonic" /></th>
                  <th scope="col" className="hidden py-3 pr-4 font-medium sm:table-cell"><T k="pages.tonics.col.for" /></th>
                  <th scope="col" className="py-3 pl-4 text-right font-medium"><T k="pages.tonics.col.days" /></th>
                  <th scope="col" className="py-3 pl-4 text-right font-medium"><T k="pages.tonics.col.price" /></th>
                  <th scope="col" className="py-3 pl-4 text-right font-medium"><T k="pages.tonics.col.per_day" /></th>
                </tr>
              </thead>
              <tbody>
                {everything.map((t) => (
                  <tr key={t.id} data-record={`tonics:${t.id}`} className="border-b border-ink/60">
                    <th scope="row" className="py-4 pr-4 font-normal">
                      <Link to={`/tonics/${t.id}`} className="font-display text-xl underline-offset-4 hover:underline">{t.name}</Link>
                      {!inStock(t) && <span className="mt-1 block text-sm"><T k="card.out" /></span>}
                    </th>
                    <td className="hidden py-4 pr-4 text-sm sm:table-cell">{t.purpose}</td>
                    <td className="py-4 pl-4 text-right tabular-nums">{t.days}</td>
                    <td className="py-4 pl-4 text-right tabular-nums">{formatPrice(t.price)}</td>
                    <td className="py-4 pl-4 text-right tabular-nums">{formatPrice(pricePerDay(t.price, t.days))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ContactBand withForm={false} />
    </>
  );
}
