import { Link } from "react-router-dom";
import { useContent } from "../../editable";
import { useCollection } from "../../data";
import { formatDate } from "../../lib/format";
import { useAdminNav } from "../../lib/admin-nav";
import { inStock, type Tonic } from "../../lib/tonics";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import OverviewPage from "../../components/admin/OverviewPage";
import { Button, Empty, Notice } from "../../components/admin";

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
        stats={[
          { label: t.tonics, value: tonics.total, icon: "package", to: "/admin/tonics" },
          { label: t.in_stock, value: tonics.items.length - out.length, icon: "done", to: "/admin/tonics?stock=in_stock" },
          { label: t.out_of_stock, value: out.length, icon: "alert", to: "/admin/tonics?stock=out_of_stock" },
          { label: t.questions, value: faqs.total, icon: "chat", to: "/admin/questions" },
        ]}
        panels={[{
          title: t.out_panel,
          content: out.length === 0 ? (
            <Empty title={t.none_title} note={t.none_note} icon="done" />
          ) : (
            <ul className="divide-y divide-line">
              {out.map((x) => (
                <li key={x.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span>
                    <span className="font-medium">{x.name}</span>
                    {x.next_batch_date && <span className="ml-2 text-sm text-ink-soft">{t.next} {formatDate(x.next_batch_date, "medium")}</span>}
                  </span>
                  <Link to={`/admin/tonics/${x.id}`}><Button kind="default" icon="edit">{t.open}</Button></Link>
                </li>
              ))}
            </ul>
          ),
        }]}
      >
        <Notice tone="info">{t.messages_note}</Notice>
      </OverviewPage>
    </AdminGate>
  );
}
