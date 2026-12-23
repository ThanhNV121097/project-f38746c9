import { useParams } from "react-router-dom";
import { useContent } from "../../editable";
import { useAdminNav } from "../../lib/admin-nav";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import RecordPage from "../../components/admin/RecordPage";

export default function AdminTonicRecord() {
  const { id } = useParams();
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.tonics");
  return (
    <AdminGate>
      <RecordPage collection="tonics" id={id} nav={nav} brand={<Logo />} title={t.title} backTo="/admin/tonics">
        <p data-testid="admin-stock-note" className="text-sm text-ink-soft">{t.stock_note}</p>
      </RecordPage>
    </AdminGate>
  );
}
