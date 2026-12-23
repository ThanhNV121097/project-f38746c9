import { Link, useSearchParams } from "react-router-dom";
import { T, useContent } from "../editable";
import { useRecord } from "../data";
import { Picture } from "../picture";
import { usePageMeta } from "../seo";
import { formatPrice } from "../lib/format";
import { fill, inStock, type Shop, type Tonic } from "../lib/tonics";
import { digits } from "../components/ContactDock";
import ContactForm from "../components/ContactForm";
import Icon, { type IconName } from "../components/Icon";
import SocialIcon from "../components/SocialIcon";

const ASKS: [IconName, string][] = [
  ["package", "pages.contact.asks.jar"],
  ["plus", "pages.contact.asks.how_many"],
  ["address", "pages.contact.asks.where"],
];

export default function Contact() {
  usePageMeta("pages.contact.title", "pages.contact.description");
  const [params] = useSearchParams();
  const tonic = useRecord<Tonic>("tonics", params.get("tonic") ?? undefined).item;
  const shop = useRecord<Shop>("shop", "an-tra").item;
  const phone = useContent<string>("contact.phone");
  const zalo = useContent<string>("contact.zalo");
  const email = useContent<string>("contact.email");
  const address = useContent<string>("contact.address");
  const hours = useContent<string>("contact.hours");
  const orderText = useContent<string>("pages.contact.order_message");
  const waitText = useContent<string>("pages.contact.waitlist_message");
  const reply = useContent<string>("band.reply");
  const photoAlt = useContent<string>("pages.contact.alt");
  const message = tonic ? fill(inStock(tonic) ? orderText : waitText, { name: tonic.name }) : "";
  const line = "inline-flex items-center gap-3";
  const reach = Boolean(digits(phone) || digits(zalo) || email || address || hours);
  const help = [
    ["/how-to-order#delivery", "pages.contact.help.delivery", "shipping"],
    ["/how-to-order#questions", "pages.contact.help.questions", "info"],
    ["/tonics", "pages.contact.help.six", "package"],
  ] as const;
  return (
    <>
      <section className="mx-auto max-w-page px-[var(--gutter)] pb-16 pt-6 lg:pb-24 lg:pt-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <T k="pages.contact.heading" as="h1" className="text-[length:var(--size-h1)] leading-[1.1]" />
            <T k="pages.contact.lede" as="p" className="mt-6 max-w-[40ch] text-ink-soft" />
            <T k="pages.contact.asks_heading" as="h2" className="mt-10 font-body text-[length:var(--size-small)] font-medium uppercase tracking-[0.12em] text-ink-soft" />
            <ul className="mt-4 border-b border-line">
              {ASKS.map(([icon, key]) => (
                <li key={key} className="flex items-center gap-3 border-t border-line py-4"><Icon name={icon} size={20} /><T k={key} /></li>
              ))}
            </ul>
            {reach && <ul className="mt-8 flex flex-col gap-3 text-sm">
              {digits(phone) && <li><a href={`tel:${digits(phone)}`} className={line}><Icon name="phone" size={18} />{phone}</a></li>}
              {digits(zalo) && <li><a href={`https://zalo.me/${digits(zalo)}`} target="_blank" rel="noreferrer" className={line}><SocialIcon network="zalo" size={18} />{zalo}</a></li>}
              {email && <li><a href={`mailto:${email}`} className={line}><Icon name="mail" size={18} />{email}</a></li>}
              {address && <li className={line}><Icon name="address" size={18} />{address}</li>}
              {hours && <li className={line}><Icon name="hours" size={18} />{hours}</li>}
            </ul>}
          </div>
          <div data-testid="contact-form-panel" className="rounded bg-ink p-6 text-ground sm:p-10 lg:col-span-7">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-end gap-2 text-spark" aria-hidden="true"><Icon name="spark" size={24} /><Icon name="spark" size={24} /></div>
              {shop && (
                <div className="text-right">
                  <p className="font-display text-[length:var(--size-numeral)] leading-none lining-nums tabular-nums">{shop.reply_hours}</p>
                  <p className="mt-2 text-[length:var(--size-small)] text-ground/70"><T k="pages.order.figures.reply" /></p>
                </div>
              )}
            </div>
            <T k="pages.contact.panel_heading" as="h2" className="mt-5 text-[length:var(--size-h2)] leading-[1.1]" />
            {tonic && (
              <p className="mt-5 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full bg-ground/10 px-4 py-2 text-sm" data-record={`tonics:${tonic.id}`}>
                <Icon name="package" size={16} />
                <T k="pages.contact.about" /> <span className="font-medium">{tonic.name}</span>
                <span className="tabular-nums text-ground/70">· {formatPrice(tonic.price)}</span>
              </p>
            )}
            <ContactForm key={tonic?.id ?? "none"} tone="dark" defaults={{ message }} className="mt-8" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-page items-center gap-12 px-[var(--gutter)] py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded">
              <Picture src="/images/contact-phone.webp" alt={photoAlt} motion="parallax" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <T k="pages.contact.help_heading" as="h2" className="max-w-[14ch] text-[length:var(--size-h2)] leading-[1.1]" />
            <ul className="mt-8 border-b border-ink">
              {help.map(([to, key, icon]) => (
                <li key={to} className="border-t border-ink">
                  <Link to={to} className="group flex items-center gap-3 py-5">
                    <Icon name={icon} size={20} />
                    <T k={key} className="flex-1 font-display text-[length:var(--size-h3)] leading-tight group-hover:underline" />
                    <Icon name="arrow" size={20} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
