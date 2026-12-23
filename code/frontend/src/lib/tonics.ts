import { schema } from "../data";

/** One tonic: the record src/data/tonics.json holds and the management area edits. */
export interface Tonic {
  id: string;
  name: string;
  need: string;
  purpose: string;
  summary: string;
  price: number;
  days: number;
  days_note?: string;
  stock: string;
  next_batch_date?: string;
  jar: string;
  pack: string;
  ingredients: string[];
  dose: string;
  water: string;
  when: string;
  keeping: string;
  not_for: string;
  taste: string;
  description: string;
  image: string;
  image_back?: string;
  position: number;
  _source?: string;
  updated_at?: string;
}

/** The shop's own details: the one record of src/data/shop.json. */
export interface Shop {
  id: string;
  reply_hours: number;
  hanoi_days: number;
  hanoi_fee: number;
  free_from: number;
  elsewhere: string;
  pickup: string;
  payment: string;
}

export interface Faq {
  id: string;
  topic: string;
  question: string;
  answer: string;
  position: number;
}

/** A jar is for sale unless its batch has run out. */
export function inStock(t: { stock?: string }): boolean {
  return t.stock !== "out_of_stock";
}

/** What a day of it costs, to the nearest dong; 0 where the days are not known. */
export function pricePerDay(price: number, days: number): number {
  if (!Number.isFinite(price) || !Number.isFinite(days) || days <= 0 || price < 0) return 0;
  return Math.round(price / days);
}

export interface Summary {
  count: number;
  inStock: number;
  longest: number;
}

/** The three figures the peach band shows, worked out from the records and never typed. */
export function summarize(rows: readonly { stock?: string; days: number }[]): Summary {
  return {
    count: rows.length,
    inStock: rows.filter(inStock).length,
    longest: rows.reduce((most, r) => Math.max(most, Number(r.days) || 0), 0),
  };
}

/** How many tonics are for each need. */
export function countByNeed(rows: readonly { need: string }[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const r of rows) out[r.need] = (out[r.need] ?? 0) + 1;
  return out;
}

/** The needs a tonic can be for, as the schema lists them (the owner edits them there). */
export function needOptions(): { value: string; label: string }[] {
  const field = schema.collections.tonics?.fields.find((f) => f.key === "need");
  return (field?.options ?? []).map((o) => (typeof o === "string" ? { value: o, label: o } : { value: o[0], label: o[1] }));
}

export function needLabel(value: string): string {
  return needOptions().find((o) => o.value === value)?.label ?? value;
}

/** "One jar is {price}" with its {price} filled in. A name nobody supplied stays as written. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in vars ? String(vars[key]) : whole));
}
