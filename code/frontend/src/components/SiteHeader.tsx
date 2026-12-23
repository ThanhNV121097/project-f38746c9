import { useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { T, useContent, useList } from "../editable";
import Logo from "./Logo";
import MenuToggle from "./MenuToggle";
import MobileMenu from "./MobileMenu";
import Pill from "./Pill";

/**
 * The header: the wordmark, the navigation as a pill of its own, and the one
 * black pill button. Below 1024px the links move into the solid full-screen
 * menu. The header is exactly --header-h tall, because that menu starts under it.
 */
export default function SiteHeader() {
  const links = useList<{ label: string; href: string }>("nav.links");
  const name = useContent<string>("site.name");
  const label = useContent<string>("nav.label");
  const cta = useContent<string>("nav.cta.href") || "/contact";
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => { setOpen(false); }, [pathname]);

  const here = (href: string) => !href.includes("#") && (href === pathname || (href !== "/" && pathname.startsWith(`${href}/`)));
  return (
    <header className="relative z-40 h-[var(--header-h)]">
      <div className="mx-auto flex h-full max-w-page items-center justify-between gap-6 px-[var(--gutter)]">
        <Link to="/" aria-label={name} className="text-ink"><Logo /></Link>
        <nav aria-label={label} className="hidden items-center gap-1 rounded-full border border-line bg-surface p-1 lg:flex">
          {links.map((l, i) => (
            <Link key={i} to={l.href} aria-current={here(l.href) ? "page" : undefined}
              className={`inline-flex h-9 items-center rounded-full px-4 text-sm transition-colors ${here(l.href) ? "bg-ink text-surface" : "text-ink hover:bg-wash"}`}>
              <T k={`nav.links.${i}.label`} />
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Pill to={cta} icon="chat" className="hidden lg:inline-flex" extra={{ "data-testid": "header-cta" }}><T k="nav.cta.label" /></Pill>
          <MenuToggle open={open} onToggle={() => setOpen((o) => !o)} className="lg:hidden" />
        </div>
      </div>
      <MobileMenu open={open} onClose={close}>
        <nav aria-label={label} className="flex flex-col">
          {links.map((l, i) => (
            <Link key={i} to={l.href} onClick={close}
              className="border-b border-line py-4 font-display text-3xl leading-tight">
              <T k={`nav.links.${i}.label`} />
            </Link>
          ))}
        </nav>
        <Pill to={cta} icon="chat" className="self-start" onClick={close}><T k="nav.cta.label" /></Pill>
      </MobileMenu>
    </header>
  );
}
