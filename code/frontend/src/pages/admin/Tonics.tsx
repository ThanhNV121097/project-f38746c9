import { useContent } from "../../editable";
import { needOptions } from "../../lib/tonics";
import { useAdminNav } from "../../lib/admin-nav";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import StockCell from "../../components/StockCell";
import ListPage from "../../components/admin/ListPage";
import { columnsFromFields, fieldsOf, type FieldSpec } from "../../components/admin/fields";
import type { Row } from "../../data";

export default function AdminTonics() {
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.tonics");
  const specs = fieldsOf("tonics");
  const shown = ["image", "name", "need", "price", "days", "stock"]
    .map((k) => specs.find((s) => s.key === k))
    .filter((s): s is FieldSpec => Boolean(s))
    .map((s) => ({ ...s, secondary: false }));
  const columns = columnsFromFields(shown).map((c) =>
    c.key === "stock" ? { ...c, render: (row: Row) => <StockCell row={row} /> } : c);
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
          { key: "stock", label: t.filter_stock, options: [["in_stock", t.state_in], ["out_of_stock", t.state_out]] },
          { key: "need", label: t.filter_need, options: needOptions().map((o) => [o.value, o.label] as const) },
        ]}
      >
        <p data-testid="admin-tonics" className="text-sm text-ink-soft">{t.hint}</p>
      </ListPage>
    </AdminGate>
  );
}
