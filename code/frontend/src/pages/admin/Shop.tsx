import { useContent } from "../../editable";
import { saveRecord, useRecord, type Row } from "../../data";
import { useAdminNav } from "../../lib/admin-nav";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import SettingsPage from "../../components/admin/SettingsPage";
import { fieldsOf } from "../../components/admin/fields";

export default function AdminShop() {
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.shop");
  const record = useRecord("shop", "an-tra").item;
  const specs = fieldsOf("shop");
  const groups = [
    { title: t.delivery, description: t.delivery_note, fields: specs.filter((f) => f.section === "Delivery") },
    { title: t.messages, description: t.messages_note, fields: specs.filter((f) => f.section === "Messages") },
  ];
  return (
    <AdminGate>
      <SettingsPage
        title={t.title}
        nav={nav}
        brand={<Logo />}
        groups={groups}
        values={record as Record<string, unknown> | undefined}
        onSave={(values) => { void saveRecord("shop", { ...(record as Row), ...values } as Row); }}
      />
    </AdminGate>
  );
}
