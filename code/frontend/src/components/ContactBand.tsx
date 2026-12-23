import { T, useContent } from "../editable";
import { useRecord } from "../data";
import { fill, type Shop } from "../lib/tonics";
import { digits } from "./ContactDock";
import ContactForm from "./ContactForm";
import Icon from "./Icon";
import Pill from "./Pill";
import SocialIcon from "./SocialIcon";

/**
 * The black band that ends the home page and the questions page: white serif
 * type, honey sparks, and the message form inside it (or, where the page
 * already has one, a single peach button to the page that does).
 */
export default function ContactBand({ withForm = true }: { withForm?: boolean }) {
  const phone = useContent<string>("contact.phone");
  const zalo = useContent<string>("contact.zalo");
  const email = useContent<string>("contact.email");
  const reply = useContent<string>("band.reply");
  const shop = useRecord<Shop>("shop", "an-tra").item;
  const line = "inline-flex items-center gap-3 text-ground";
  return (
    <section data-testid="home-contact-band" className="bg-ink text-ground">
      <div className="mx-auto grid max-w-page gap-12 px-[var(--gutter)] py-16 lg:grid-cols-2 lg:items-start lg:gap-16 lg:py-24">
        <div>
          <div className="flex items-end gap-2 text-spark" aria-hidden="true">
            <Icon name="spark" size={34} /><Icon name="spark" size={18} /><Icon name="spark" size={12} />
          </div>
          <T k="band.heading" as="h2" className="mt-6 max-w-[14ch] text-[length:var(--size-h2)] leading-[1.1]" />
          <T k="band.line" as="p" className="mt-4 max-w-[46ch] text-ground/70" />
          <ul className="mt-8 flex flex-col gap-3">
            {digits(phone) && <li><a href={`tel:${digits(phone)}`} className={line}><Icon name="phone" size={18} />{phone}</a></li>}
            {digits(zalo) && <li><a href={`https://zalo.me/${digits(zalo)}`} target="_blank" rel="noreferrer" className={line}><SocialIcon network="zalo" size={18} />{zalo}</a></li>}
            {email && <li><a href={`mailto:${email}`} className={line}><Icon name="mail" size={18} />{email}</a></li>}
            {shop && <li className="inline-flex items-center gap-3 text-ground/70"><Icon name="hours" size={18} />{fill(reply, { hours: shop.reply_hours })}</li>}
          </ul>
        </div>
        {withForm ? (
          <ContactForm tone="dark" />
        ) : (
          <div className="lg:pt-14">
            <Pill to="/contact" kind="peach" icon="chat"><T k="nav.cta.label" /></Pill>
          </div>
        )}
      </div>
    </section>
  );
}
