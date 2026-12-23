import { useContent } from "../../editable";
import { needOptions, inStock } from "../../lib/tonics";
import { useAdminNav } from "../../lib/admin-nav";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import ListPage from "../../components/admin/ListPage";
import { columnsFromFields, fieldsOf, toneOf, type FieldSpec } from "../../components/admin/fields";
import { saveRow } from "../../components/admin/store";
import { Badge, Button } from "../../components/admin";
import type { Row } from "../../data";

/** The stock cell: the state in words, and the one button that changes it. */
function StockCell({ row, out, back }: { row: Row; out: string; back: string }) {
  const gone = !inStock(row as { stock?: string });
  const state = gone ? "out_of_stock" : "in_stock";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone={toneOf(state)}>{gone ? "Out of stock" : "In stock"}</Badge>
      <Button kind="quiet" icon={gone ? "check" : "alert"}
        onClick={() => { void saveRow("tonics", { ...row, stock: gone ? "in_stock" : "out_of_stock" }); }}>
        {gone ? back : out}
      </Button>
    </div>
  );
}

export default function AdminTonics() {
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.tonics");
  const specs = fieldsOf("tonics");
  const shown = ["image", "name", "need", "price", "days", "stock"]
    .map((k) => specs.find((s) => s.key === k))
    .filter((s): s is FieldSpec => Boolean(s))
    .map((s) => ({ ...s, secondary: false }));
  const columns = columnsFromFields(shown).map((c) =>
    c.key === "stock" ? { ...c, render: (row: Row) => <StockCell row={row} out={t.mark_out} back={t.mark_in} /> } : c);
  return (
    <AdminGate>
      <ListPage
        collection="tonics"
        title={t.title}
        nav={nav}
        brand={<Logo />}
        columns={columns}
        rowHref={(r) => `/admin/tonics/${r.id}`}
        searchPlaceholder={t.search}
        filters={[
          { key: "stock", label: t.filter_stock, options: [["in_stock", "In stock"], ["out_of_stock", "Out of stock"]] },
          { key: "need", label: t.filter_need, options: needOptions().map((o) => [o.value, o.label] as const) },
        ]}
      >
        <p data-testid="admin-tonics" className="text-sm text-ink-soft">{t.hint}</p>
      </ListPage>
    </AdminGate>
  );
}
