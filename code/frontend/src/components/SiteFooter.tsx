import { Link } from "react-router-dom";
import { T, useContent, useList } from "../editable";
import { useCollection } from "../data";
import type { Tonic } from "../lib/tonics";
import { digits } from "./ContactDock";
import Icon from "./Icon";
import Logo from "./Logo";
import PhotoCredits from "./PhotoCredits";
import SocialIcon from "./SocialIcon";

/** The foot of every public page: the six, how to order, and the ways to reach us that have been given. */
export default function SiteFooter() {
  const name = useContent<string>("site.name");
  const phone = useContent<string>("contact.phone");
  const zalo = useContent<string>("contact.zalo");
  const email = useContent<string>("contact.email");
  const address = useContent<string>("contact.address");
  const hours = useContent<string>("contact.hours");
  const order = useList<{ label: string; href: string }>("footer.order");
  const tonics = useCollection<Tonic>("tonics", { sort: "position", pageSize: 12 }).items;
  const line = "flex items-start gap-3 text-sm";
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" aria-label={name} className="text-ink"><Logo /></Link>
          <T k="footer.line" as="p" className="mt-4 max-w-[30ch] text-sm text-ink-soft" />
        </div>
        <div>
          <T k="footer.six" as="h2" className="font-body text-[length:var(--size-small)] font-medium uppercase tracking-[0.12em] text-ink-soft" />
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {tonics.map((t) => (
              <li key={t.id}><Link to={`/tonics/${t.id}`} className="hover:underline">{t.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <T k="footer.order_heading" as="h2" className="font-body text-[length:var(--size-small)] font-medium uppercase tracking-[0.12em] text-ink-soft" />
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {order.map((l, i) => (
              <li key={i}><Link to={l.href} className="hover:underline"><T k={`footer.order.${i}.label`} /></Link></li>
            ))}
          </ul>
        </div>
        <div>
          <T k="footer.reach" as="h2" className="font-body text-[length:var(--size-small)] font-medium uppercase tracking-[0.12em] text-ink-soft" />
          <ul className="mt-4 flex flex-col gap-3">
            {digits(phone) && <li><a href={`tel:${digits(phone)}`} className={line}><Icon name="phone" size={18} />{phone}</a></li>}
            {digits(zalo) && <li><a href={`https://zalo.me/${digits(zalo)}`} target="_blank" rel="noreferrer" className={line}><SocialIcon network="zalo" size={18} />{zalo}</a></li>}
            {email && <li><a href={`mailto:${email}`} className={line}><Icon name="mail" size={18} />{email}</a></li>}
            {address && <li className={line}><Icon name="address" size={18} />{address}</li>}
            {hours && <li className={line}><Icon name="hours" size={18} />{hours}</li>}
            <li><Link to="/contact" className={line}><Icon name="chat" size={18} /><T k="footer.message" /></Link></li>
            <li><Link to="/admin/sign-in" className={`${line} text-ink-soft hover:text-ink`}><Icon name="lock" size={18} /><T k="footer.owner" /></Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-[var(--gutter)] py-6 text-[length:var(--size-small)] text-ink-soft">
          <p>{name} · <T k="footer.place" /></p>
          <PhotoCredits />
        </div>
      </div>
    </footer>
  );
}
