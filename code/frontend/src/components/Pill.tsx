import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon, { type IconName } from "./Icon";

type Kind = "ink" | "peach" | "line" | "light";

/** The template's one button: a full-radius pill, 40px tall, 14px type. */
const KINDS: Record<Kind, string> = {
  ink: "bg-ink text-surface hover:bg-ink-soft",
  peach: "bg-accent text-accent-ink hover:bg-accent-soft",
  line: "border border-ink text-ink hover:bg-ink hover:text-surface",
  light: "bg-surface text-ink hover:bg-wash",
};

type Data = { [key: `data-${string}`]: string | boolean | undefined };

export default function Pill({ to, href, kind = "ink", icon, end, children, className = "", onClick, extra = {} }: {
  to?: string;
  href?: string;
  kind?: Kind;
  icon?: IconName;
  end?: IconName;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  extra?: Data;
}) {
  const cls = `inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors ${KINDS[kind]} ${className}`;
  const body = (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {end && <Icon name={end} size={16} />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...extra}>{body}</Link>;
  if (href) return <a href={href} className={cls} {...extra}>{body}</a>;
  return <button type="button" onClick={onClick} className={cls} {...extra}>{body}</button>;
}
