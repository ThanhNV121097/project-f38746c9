import { useState } from "react";
import { T, useContent, useList } from "../editable";
import { useCollection, useRecord } from "../data";
import { Picture } from "../picture";
import { usePageMeta } from "../seo";
import { formatPrice } from "../lib/format";
import { fill, type Faq, type Shop } from "../lib/tonics";
import ContactBand from "../components/ContactBand";
import Icon, { type IconName } from "../components/Icon";
import Numeral from "../components/Numeral";
import Pill from "../components/Pill";

/** One question: its answer is in the page only while it is open. */
function FaqRow({ faq, number }: { faq: Faq; number: number }) {
  const [open, setOpen] = useState(false);
  return (
    <li data-record={`faqs:${faq.id}`} className="border-t border-ink">
      <details className="group" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary className="grid cursor-pointer list-none grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 py-5 [&::-webkit-details-marker]:hidden">
          <span className="text-sm tabular-nums">{String(number).padStart(2, "0")}</span>
          <span className="font-display text-[length:var(--size-h3)] leading-tight">{faq.question}</span>
          <Icon name="expand" size={20} className="transition-transform group-open:rotate-180" />
        </summary>
        {open && <p className="max-w-[60ch] pb-6 pl-[3rem]">{faq.answer}</p>}
      </details>
    </li>
  );
}

export default function HowToOrder() {
  usePageMeta("pages.order.title", "pages.order.description");
  const shop = useRecord<Shop>("shop", "an-tra").item;
  const faqs = useCollection<Faq>("faqs", { sort: "position", pageSize: 30 }).items;
  const steps = useList<{ title: string; body: string; icon: string }>("pages.order.steps");
  const hanoi = useContent<string>("pages.order.delivery.hanoi");
  const free = useContent<string>("pages.order.delivery.free");
  const parcelAlt = useContent<string>("pages.order.alt");
  return (
    <>
      <section className="mx-auto max-w-page px-[var(--gutter)] pb-16 pt-6 lg:pb-24 lg:pt-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <T k="pages.order.heading" as="h1" className="text-[length:var(--size-h1)] leading-[1.1]" />
            <T k="pages.order.lede" as="p" className="mt-6 max-w-[48ch] text-ink-soft" />
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Pill to="/contact" icon="chat" extra={{ "data-magnetic": true }}><T k="nav.cta.label" /></Pill>
              <Pill to="/tonics" kind="line" end="arrow"><T k="hero.cta.label" /></Pill>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Picture src="/images/order-parcel.webp" alt={parcelAlt} motion="parallax" loading="eager" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <T k="pages.order.steps_heading" as="h2" className="max-w-[12ch] text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="pages.order.steps_line" as="p" className="mt-4 max-w-[34ch] text-ink-soft" />
          </div>
          <ol data-testid="order-steps" className="border-b border-ink lg:col-span-8">
            {steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[3.5rem_1fr] items-start gap-4 border-t border-ink py-7 sm:grid-cols-[5rem_1fr]">
                <span className="font-display text-5xl leading-none lining-nums tabular-nums">{i + 1}</span>
                <div>
                  <p className="flex items-center gap-3 font-display text-[length:var(--size-h3)] leading-tight">
                    <Icon name={s.icon as IconName} size={22} /><T k={`pages.order.steps.${i}.title`} />
                  </p>
                  <T k={`pages.order.steps.${i}.body`} as="p" className="mt-2 max-w-[56ch] text-ink-soft" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {shop && (
        <section className="bg-accent text-accent-ink">
          <div className="mx-auto grid max-w-page items-end gap-12 px-[var(--gutter)] py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
            <T k="pages.order.band" as="p" className="max-w-[26ch] font-display text-[length:var(--size-statement)] leading-[1.2]" />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.6fr)] sm:gap-6">
              <Numeral value={shop.reply_hours} caption={<T k="pages.order.figures.reply" />} />
              <Numeral value={shop.hanoi_days} caption={<T k="pages.order.figures.days" />} />
              <Numeral className="col-span-2 sm:col-span-1" small value={formatPrice(shop.free_from)} count={false} caption={<T k="pages.order.figures.free" />} />
            </div>
          </div>
        </section>
      )}

      {shop && (
        <section id="delivery" className="mx-auto max-w-page px-[var(--gutter)] py-16 lg:py-24">
          <T k="pages.order.delivery.heading" as="h2" className="max-w-[16ch] text-[length:var(--size-h2)] leading-[1.1]" />
          <T k="pages.order.delivery.line" as="p" className="mt-4 max-w-[52ch] text-ink-soft" />
          <dl data-testid="delivery-table" className="mt-12 border-b border-ink">
            <div className="grid gap-x-8 gap-y-2 border-t border-ink py-6 sm:grid-cols-[12rem_1fr_auto]">
              <dt className="font-display text-[length:var(--size-h3)] leading-tight"><T k="pages.order.delivery.hanoi_label" /></dt>
              <dd className="max-w-[54ch]">{fill(hanoi, { days: shop.hanoi_days })}</dd>
              <dd className="text-right tabular-nums sm:min-w-[9rem]">
                <span className="block font-medium">{formatPrice(shop.hanoi_fee)}</span>
                <span className="block text-sm text-ink-soft">{fill(free, { amount: formatPrice(shop.free_from) })}</span>
              </dd>
            </div>
            <div className="grid gap-x-8 gap-y-2 border-t border-ink py-6 sm:grid-cols-[12rem_1fr_auto]">
              <dt className="font-display text-[length:var(--size-h3)] leading-tight"><T k="pages.order.delivery.elsewhere_label" /></dt>
              <dd className="max-w-[54ch]">{shop.elsewhere}</dd>
              <dd className="text-right sm:min-w-[9rem]"><T k="pages.order.delivery.elsewhere_fee" /></dd>
            </div>
            <div className="grid gap-x-8 gap-y-2 border-t border-ink py-6 sm:grid-cols-[12rem_1fr_auto]">
              <dt className="font-display text-[length:var(--size-h3)] leading-tight"><T k="pages.order.delivery.pickup_label" /></dt>
              <dd className="max-w-[54ch]">{shop.pickup}</dd>
              <dd className="text-right sm:min-w-[9rem]"><T k="pages.order.delivery.pickup_fee" /></dd>
            </div>
            <div className="grid gap-x-8 gap-y-2 border-t border-ink py-6 sm:grid-cols-[12rem_1fr_auto]">
              <dt className="font-display text-[length:var(--size-h3)] leading-tight"><T k="pages.order.delivery.pay_label" /></dt>
              <dd className="max-w-[54ch]">{shop.payment}</dd>
              <dd className="sm:min-w-[9rem]" />
            </div>
          </dl>
        </section>
      )}

      <section id="questions" className="bg-band text-band-ink">
        <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <T k="pages.order.questions_heading" as="h2" className="max-w-[12ch] text-[length:var(--size-h2)] leading-[1.1]" />
            <T k="pages.order.questions_line" as="p" className="mt-6 max-w-[34ch]" />
            <Pill to="/contact" icon="chat" className="mt-8"><T k="pages.order.ask" /></Pill>
          </div>
          <ol className="border-b border-ink lg:col-span-8">
            {faqs.map((f, i) => <FaqRow key={f.id} faq={f} number={i + 1} />)}
          </ol>
        </div>
      </section>

      <ContactBand withForm={false} />
    </>
  );
}
