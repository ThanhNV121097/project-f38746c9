import { useContent } from "../editable";
import { inStock } from "../lib/tonics";
import { toneOf } from "./admin/fields";
import { saveRow } from "./admin/store";
import { Badge, Button } from "./admin";
import type { Row } from "../data";

/**
 * A jar's stock in the owner's area: the state in words and the one button
 * that changes it. Used by the tonics list and by the overview, so marking a
 * batch as run out is the same tap in both.
 */
export default function StockCell({ row }: { row: Row }) {
  const t = useContent<Record<string, string>>("pages.admin.tonics");
  const gone = !inStock(row as { stock?: string });
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge tone={toneOf(gone ? "out_of_stock" : "in_stock")}>{gone ? t.state_out : t.state_in}</Badge>
      <Button kind="quiet" icon={gone ? "check" : "alert"} data-testid={`stock-toggle-${row.id}`}
        onClick={() => { void saveRow("tonics", { ...row, stock: gone ? "in_stock" : "out_of_stock" }); }}>
        {gone ? t.mark_in : t.mark_out}
      </Button>
    </div>
  );
}
