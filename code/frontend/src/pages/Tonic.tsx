import { Link, useParams } from "react-router-dom";
import { T, useContent } from "../editable";
import { useRecord } from "../data";
import { useRecordMeta } from "../seo";
import { formatDate, formatPrice } from "../lib/format";
import { fill, inStock, needLabel, pricePerDay, type Tonic } from "../lib/tonics";
import DayMeter from "../components/DayMeter";
import Icon, { type IconName } from "../components/Icon";
import Pill from "../components/Pill";
import ProductGallery from "../components/ProductGallery";
import ProductTabs from "../components/ProductTabs";
import RelatedRow from "../components/RelatedRow";
import SpecList from "../components/SpecList";
import TonicCard from "../components/TonicCard";

export default function TonicPage() {
  const { id } = useParams();
  const { item } = useRecord<Tonic>("tonics", id);
  useRecordMeta(item ? { name: item.name, description: item.summary, image: item.image, price: item.price, currency: "VND" } : null);
  const bandText = useContent<string>("pages.tonic.band");
  const daysOne = useContent<string>("units.day");
  const daysMany = useContent<string>("units.days");
  const crumb = useContent<string>("pages.tonic.crumb");
  const nextBatch = useContent<string>("pages.tonic.next_batch");

  if (!item) {
    return (
      <section className="mx-auto max-w-page px-[var(--gutter)] py-16 lg:py-24">
        <T k="pages.tonic.missing" as="h1" className="text-[length:var(--size-h1)] leading-[1.1]" />
        <Pill to="/tonics" kind="line" icon="back" className="mt-8"><T k="pages.tonic.back" /></Pill>
      </section>
    );
  }

  const out = !inStock(item);
  const perDay = pricePerDay(item.price, item.days);
  const dayWord = item.days === 1 ? daysOne : daysMany;
  const take: [IconName, string, string][] = [
    ["dose", "pages.tonic.take.how_much", item.dose],
    ["temperature", "pages.tonic.take.in_what", item.water],
    ["hours", "pages.tonic.take.when", item.when],
  ];
  const order = `/contact?tonic=${item.id}`;
  return (
    <>
      <section data-record={`tonics:${item.id}`} className="mx-auto max-w-page px-[var(--gutter)] pb-16 pt-4 lg:pb-24">
        <nav aria-label={crumb} className="flex items-center gap-2 text-sm text-ink-soft">
          <Link to="/tonics" className="inline-flex items-center gap-1 hover:text-ink"><Icon name="back" size={16} /><T k="pages.tonic.back" /></Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{item.name}</span>
        </nav>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <div className="flex flex-col lg:col-span-6">
            <p className="inline-flex h-7 self-start items-center rounded-full bg-accent-soft px-3 text-[length:var(--size-small)]">{needLabel(item.need)}</p>
            <h1 className="mt-4 text-[length:var(--size-h1)] leading-[1.1]">{item.name}</h1>
            <p className="mt-6 font-display text-[length:var(--size-h3)] leading-tight">{item.purpose}</p>
            <p className="mt-4 max-w-[44ch] text-ink-soft">{item.summary}</p>
            <dl className="mt-8 flex items-end justify-between gap-x-4 border-t border-ink pt-5">
              <div data-testid="tonic-days" className="flex flex-col-reverse gap-2">
                <dt className="text-[length:var(--size-small)] text-ink-soft"><T k="pages.tonic.fig.days" /></dt>
                <dd className="font-display text-[length:var(--size-figure)] leading-none lining-nums tabular-nums">{item.days}</dd>
              </div>
              <div className="flex flex-col-reverse gap-2">
                <dt className="text-[length:var(--size-small)] text-ink-soft"><T k="pages.tonic.fig.jar" /></dt>
                <dd className="font-display text-[length:var(--size-figure)] leading-none lining-nums tabular-nums">{item.jar}</dd>
              </div>
              <div className="flex flex-col-reverse gap-2 text-right">
                <dt className="text-[length:var(--size-small)] text-ink-soft"><T k="pages.tonic.fig.price" /></dt>
                <dd className="font-display text-[length:var(--size-figure)] leading-none lining-nums tabular-nums">{formatPrice(item.price)}</dd>
              </div>
            </dl>
            <DayMeter days={item.days} label={`${item.days} ${dayWord}`} className="mt-6" />
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
              <Pill to={order} icon="chat" extra={{ "data-testid": "order-button", "data-magnetic": true }}>
                <T k={out ? "pages.tonic.waitlist" : "pages.tonic.order"} />
              </Pill>
              <p data-testid="stock-status" className="inline-flex items-center gap-2 text-sm">
                <Icon name={out ? "alert" : "done"} size={18} />
                <T k={out ? "card.out" : "pages.tonic.in_stock"} />
                {out && item.next_batch_date && (
                  <span className="text-ink-soft">· {fill(nextBatch, { date: formatDate(item.next_batch_date) })}</span>
                )}
              </p>
            </div>
          </div>
          <div className="flex flex-col lg:col-span-6">
            <ProductGallery images={[item.image, item.image_back]} alt={item.name} aspect="4/3" fill className="flex-1" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-14 px-[var(--gutter)] py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <T k="pages.tonic.in_it" as="h2" className="text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="pages.tonic.in_it_line" as="p" className="mt-4 text-ink-soft" />
            <ul className="mt-8 border-b border-line">
              {item.ingredients.map((name) => (
                <li key={name} className="border-t border-line py-4 font-display text-[length:var(--size-h3)] leading-tight">{name}</li>
              ))}
            </ul>
          </div>
          <div className="h-full">
            <div className="h-full rounded bg-surface p-6 sm:p-8">
              <T k="pages.tonic.on_jar" as="h2" className="text-[length:var(--size-h3)] leading-tight" />
              <SpecList className="mt-4" items={[
                [<T key="a" k="pages.tonic.spec.jar" />, item.jar],
                [<T key="b" k="pages.tonic.spec.pack" />, item.pack],
                [<T key="c" k="pages.tonic.spec.lasts" />, <span key="c"><span className="tabular-nums">{item.days}</span> {dayWord}{item.days_note && <span className="block text-ink-soft">{item.days_note}</span>}</span>],
                [<T key="d" k="pages.tonic.spec.per_day" />, <span key="d" className="tabular-nums">{formatPrice(perDay)}</span>],
              ]} />
            </div>
          </div>
          <ProductTabs className="lg:col-span-2" tabs={[
            { label: <T k="pages.tonic.tabs.about" />, content: item.description && (<><p className="max-w-[60ch]">{item.description}</p>{item.taste && <p className="mt-4 max-w-[60ch] text-ink-soft"><T k="pages.tonic.tastes" />: {item.taste}</p>}</>) },
            { label: <T k="pages.tonic.tabs.keeping" />, content: item.keeping && <p className="max-w-[60ch]">{item.keeping}</p> },
            { label: <T k="pages.tonic.tabs.safety" />, content: item.not_for && <p className="max-w-[60ch]">{item.not_for}</p> },
          ]} />
        </div>
      </section>

      <section className="bg-ink text-ground">
        <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-5">
            <div className="flex items-end gap-2 text-spark" aria-hidden="true"><Icon name="spark" size={24} /><Icon name="spark" size={24} /></div>
            <T k="pages.tonic.take.heading" as="h2" className="mt-6 text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="pages.tonic.take.line" as="p" className="mt-4 max-w-[36ch] text-ground/70" />
          </div>
          <ol className="lg:col-span-7">
            {take.map(([icon, label, value]) => (
              <li key={label} className="grid grid-cols-[2.5rem_1fr] items-start gap-4 border-t border-ground/25 py-6 last:border-b">
                <Icon name={icon} size={26} className="mt-1 text-spark" />
                <div>
                  <T k={label} as="p" className="text-[length:var(--size-small)] uppercase tracking-[0.12em] text-ground/70" />
                  <p className="mt-1 font-display text-[length:var(--size-statement)] leading-[1.15]">{value}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-accent text-accent-ink">
        <div className="mx-auto grid max-w-page items-center gap-10 px-[var(--gutter)] py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:py-24">
          <p className="max-w-[28ch] font-display text-[length:var(--size-statement)] leading-[1.2] lining-nums">
            {fill(bandText, { name: item.name, price: formatPrice(item.price), days: item.days, per_day: formatPrice(perDay) })}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:justify-end">
            <Pill to={order} icon="chat"><T k={out ? "pages.tonic.waitlist" : "pages.tonic.order"} /></Pill>
            <Link to="/how-to-order#delivery" className="inline-flex items-center gap-2 text-sm underline underline-offset-4"><Icon name="shipping" size={16} /><T k="pages.tonic.delivery" /></Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-page px-[var(--gutter)] py-16 lg:py-24">
        <RelatedRow<Tonic> collection="tonics" exclude={item.id} where={{ need: item.need }} max={3} phone={1}
          title={<T k="pages.tonic.next" as="h2" className="text-[length:var(--size-h2)] leading-[1.1]" />}>
          {(t) => <TonicCard tonic={t} />}
        </RelatedRow>
      </div>
    </>
  );
}
