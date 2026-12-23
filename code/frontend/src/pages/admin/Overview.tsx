import { Link } from "react-router-dom";
import { useContent } from "../../editable";
import { useCollection, type Row } from "../../data";
import { formatDate, formatPrice } from "../../lib/format";
import { useAdminNav } from "../../lib/admin-nav";
import { inStock, type Tonic } from "../../lib/tonics";
import AdminGate from "../../components/AdminGate";
import Icon from "../../components/Icon";
import Logo from "../../components/Logo";
import ProductImage from "../../components/ProductImage";
import StockCell from "../../components/StockCell";
import OverviewPage from "../../components/admin/OverviewPage";
import { Empty, Notice } from "../../components/admin";

export default function AdminOverview() {
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.overview");
  const tonics = useCollection<Tonic>("tonics", { sort: "position", pageSize: 50 });
  const faqs = useCollection("faqs", { pageSize: 1 });
  const out = tonics.items.filter((x) => !inStock(x));
  return (
    <AdminGate>
      <OverviewPage
        title={t.title}
        nav={nav}
        brand={<Logo />}
        intro={t.lede}
        stats={[
          { label: t.tonics, value: tonics.total, icon: "package", to: "/admin/tonics" },
          { label: t.in_stock, value: tonics.items.length - out.length, icon: "done", to: "/admin/tonics?stock=in_stock" },
          { label: t.out_of_stock, value: out.length, icon: "alert", to: "/admin/tonics?stock=out_of_stock" },
          { label: t.questions, value: faqs.total, icon: "chat", to: "/admin/questions" },
        ]}
        panels={[{
          title: t.jars_panel,
          description: t.jars_note,
          content: tonics.items.length === 0 ? (
            <Empty title={t.jars_empty_title} note={t.jars_empty_note} icon="package" />
          ) : (
            <>
              <ul data-testid="overview-jars" className="divide-y divide-line">
                {tonics.items.map((x) => (
                  <li key={x.id} data-record={`tonics:${x.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
                    <div className="flex min-w-0 flex-1 basis-48 items-center gap-3">
                      <div className="w-12 shrink-0">
                        <ProductImage src={x.image} alt="" aspect="1/1" sizes="48px" />
                      </div>
                      <div className="min-w-0">
                        <Link to={`/admin/tonics/${x.id}`} className="block break-words font-medium hover:underline">{x.name}</Link>
                        <p className="text-sm tabular-nums text-ink-soft">
                          {formatPrice(x.price)}
                          {!inStock(x) && x.next_batch_date && ` · ${t.next} ${formatDate(x.next_batch_date)}`}
                        </p>
                      </div>
                    </div>
                    <StockCell row={x as unknown as Row} />
                  </li>
                ))}
              </ul>
              <Link to="/admin/tonics" className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
                {t.all_tonics}<Icon name="arrow" size={16} />
              </Link>
            </>
          ),
        }]}
      >
        <Notice tone="info">{t.messages_note}</Notice>
      </OverviewPage>
    </AdminGate>
  );
}
