import { describe, expect, it } from "vitest";
import { countByNeed, fill, inStock, needLabel, needOptions, pricePerDay, summarize } from "../lib/tonics";

describe("inStock", () => {
  it("is true until a batch is marked out", () => {
    expect(inStock({ stock: "in_stock" })).toBe(true);
    expect(inStock({})).toBe(true);
    expect(inStock({ stock: "out_of_stock" })).toBe(false);
  });
});

describe("pricePerDay", () => {
  it("rounds to the nearest dong", () => {
    expect(pricePerDay(135000, 16)).toBe(8438);
    expect(pricePerDay(95000, 10)).toBe(9500);
  });
  it("is 0 where the days are not known", () => {
    expect(pricePerDay(95000, 0)).toBe(0);
    expect(pricePerDay(95000, -3)).toBe(0);
    expect(pricePerDay(95000, Number.NaN)).toBe(0);
  });
  it("is 0 for a price that is not a price", () => {
    expect(pricePerDay(-1, 10)).toBe(0);
  });
});

describe("summarize", () => {
  it("counts the jars, those in stock, and the longest-lasting", () => {
    const rows = [
      { stock: "in_stock", days: 10 },
      { stock: "out_of_stock", days: 35 },
      { stock: "in_stock", days: 16 },
    ];
    expect(summarize(rows)).toEqual({ count: 3, inStock: 2, longest: 35 });
  });
  it("is all zeros with nothing in it", () => {
    expect(summarize([])).toEqual({ count: 0, inStock: 0, longest: 0 });
  });
  it("ignores days that are not numbers", () => {
    expect(summarize([{ stock: "in_stock", days: Number.NaN }]).longest).toBe(0);
  });
});

describe("countByNeed", () => {
  it("counts by need", () => {
    expect(countByNeed([{ need: "slump" }, { need: "sleep" }, { need: "slump" }])).toEqual({ slump: 2, sleep: 1 });
  });
  it("is empty for no tonics", () => {
    expect(countByNeed([])).toEqual({});
  });
});

describe("fill", () => {
  it("puts values into their places", () => {
    expect(fill("One jar is {price} for {days} days.", { price: "95.000 ₫", days: 10 })).toBe("One jar is 95.000 ₫ for 10 days.");
  });
  it("leaves a name nobody supplied as it was written", () => {
    expect(fill("Hello {name}", {})).toBe("Hello {name}");
  });
});

describe("needs", () => {
  it("are read from the schema the owner edits", () => {
    const needs = needOptions();
    expect(needs.map((n) => n.value)).toContain("sleep");
    expect(needLabel("sleep")).toBe("Sleep");
  });
  it("fall back to the stored word for one the schema does not list", () => {
    expect(needLabel("unknown")).toBe("unknown");
  });
});
