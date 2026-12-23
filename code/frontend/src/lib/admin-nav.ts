import { useContent } from "../editable";
import type { NavGroup } from "../components/DashboardLayout";

/** The menu down the left of the owner's area: every screen it has, and the way back to the site. */
export function useAdminNav(): NavGroup[] {
  const label = useContent<Record<string, string>>("pages.admin.nav");
  return [
    {
      items: [
        { to: "/admin", label: label.overview, icon: "dashboard" },
        { to: "/admin/tonics", label: label.tonics, icon: "package" },
        { to: "/admin/questions", label: label.questions, icon: "chat" },
        { to: "/admin/shop", label: label.shop, icon: "store" },
      ],
    },
    { items: [{ to: "/", label: label.site, icon: "external" }] },
  ];
}
