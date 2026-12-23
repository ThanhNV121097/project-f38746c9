import { useContent } from "../../editable";
import SignInPage from "../../components/admin/SignInPage";
import Logo from "../../components/Logo";
import { usePageMeta } from "../../seo";

export default function AdminSignIn() {
  usePageMeta("pages.admin.signin.title");
  return (
    <SignInPage
      title={useContent<string>("pages.admin.signin.heading")}
      description={useContent<string>("pages.admin.signin.description")}
      note={useContent<string>("pages.admin.signin.note")}
      to="/admin"
      brand={<Logo />}
    />
  );
}
