import { useContent } from "../../editable";
import { useAdminNav } from "../../lib/admin-nav";
import AdminGate from "../../components/AdminGate";
import Logo from "../../components/Logo";
import ListPage from "../../components/admin/ListPage";

export default function AdminQuestions() {
  const nav = useAdminNav();
  const t = useContent<Record<string, string>>("pages.admin.questions");
  return (
    <AdminGate>
      <ListPage
        collection="faqs"
        title={t.title}
        nav={nav}
        brand={<Logo />}
        searchPlaceholder={t.search}
        filters={[{ key: "topic", label: t.filter_topic, options: [["ordering", "Ordering"], ["delivery", "Delivery"], ["keeping", "Keeping"], ["safety", "Who it is for"]] }]}
      />
    </AdminGate>
  );
}
