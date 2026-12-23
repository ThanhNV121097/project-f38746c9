import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { T, useContent } from "../editable";
import { canSend, sendEnquiry } from "../site";
import { MAX_LENGTH, focusFirstInvalid } from "../lib/forms";
import Icon from "./Icon";

/**
 * The contact form. What a customer sends reaches the owner in Agent Team
 * (src/site.ts), so this form is never decoration: keep it wherever the site
 * asks people to get in touch. `fields` adds a booking's own questions —
 * [{ key: "date", type: "date" }] — each labelled by contact.form.fields.<key>.
 *
 * `tone="dark"` draws it on the black band (white serif ground, peach pill);
 * `defaults` fills what a visitor has already told us, such as the jar they
 * came from. Its words are content.json's contact.form.*.
 */
export interface FormField {
  key: string;
  type?: "text" | "date" | "time" | "number";
}

type State = "idle" | "sending" | "sent" | "failed";

export default function ContactForm({ fields = [], className = "", tone = "light", defaults = {} }: {
  fields?: FormField[];
  className?: string;
  tone?: "light" | "dark";
  defaults?: Record<string, string>;
}) {
  const [state, setState] = useState<State>("idle");
  const [problem, setProblem] = useState("");
  const offline = useContent("contact.form.offline");
  const form = useRef<HTMLFormElement>(null);
  const dark = tone === "dark";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      focusFirstInvalid(form.current);
      return;
    }
    const data = new FormData(e.currentTarget);
    const value = (k: string) => String(data.get(k) ?? "").trim();
    const details: Record<string, string> = {};
    for (const f of fields) if (value(f.key)) details[f.key] = value(f.key);
    setState("sending");
    try {
      await sendEnquiry({ name: value("name"), reply_to: value("reply_to"), message: value("message"), details, website: value("website") });
      setState("sent");
    } catch (err) {
      setProblem(err instanceof Error ? err.message : "");
      setState("failed");
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className={`flex items-start gap-3 text-lg ${className}`}>
        <Icon name="done" size={24} className={dark ? "text-spark" : "text-ink"} />
        <T k="contact.form.sent" />
      </p>
    );
  }
  // border-field, not border-line: --line is a hairline meant to be nearly
  // invisible, and a field that borrows it has no edge a reader can find.
  const input = dark
    ? "w-full appearance-none rounded-sm border border-ground/50 bg-transparent px-4 py-3 text-ground"
    : "w-full appearance-none rounded-sm border border-field bg-surface px-4 py-3 text-ink";
  const button = dark ? "bg-accent text-accent-ink hover:bg-accent-soft" : "bg-ink text-surface hover:bg-ink-soft";
  return (
    <form ref={form} noValidate onSubmit={(e) => void submit(e)} className={`flex flex-col gap-4 ${className}`}>
      <Field k="name" dark={dark}><input id="contact-name" name="name" autoComplete="name" required maxLength={MAX_LENGTH.name} className={input} /></Field>
      <Field k="reply_to" dark={dark}><input id="contact-reply_to" name="reply_to" autoComplete="tel" required maxLength={MAX_LENGTH.email} className={input} /></Field>
      {fields.map((f) => (
        <Field key={f.key} k={`fields.${f.key}`} dark={dark}>
          <input name={f.key} type={f.type ?? "text"} defaultValue={defaults[f.key]} maxLength={MAX_LENGTH.text} className={input} />
        </Field>
      ))}
      <Field k="message" dark={dark}>
        <textarea id="contact-message" name="message" rows={4} required defaultValue={defaults.message} maxLength={MAX_LENGTH.message} className={input} />
      </Field>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      {state === "failed" && <p role="alert" className="text-sm">{problem}</p>}
      {!canSend && <p className={`text-sm ${dark ? "text-ground/70" : "text-ink-soft"}`}>{offline}</p>}
      <button type="submit" data-testid="contact-submit" disabled={state === "sending"}
        className={`inline-flex h-10 items-center gap-2 self-start rounded-full px-5 text-sm font-medium transition-colors disabled:opacity-60 ${button}`}>
        <Icon name="send" size={16} />
        <T k={state === "sending" ? "contact.form.sending" : "contact.form.send"} />
      </button>
    </form>
  );
}

function Field({ k, dark, children }: { k: string; dark: boolean; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm">
      <T k={`contact.form.${k}`} className={dark ? "text-ground/70" : "text-ink-soft"} />
      {children}
    </label>
  );
}
