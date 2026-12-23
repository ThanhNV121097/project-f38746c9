import { Link } from "react-router-dom";
import { T, useContent, useList } from "../../editable";
import { SignInForm } from "../../components/admin/SignInPage";
import Icon, { type IconName } from "../../components/Icon";
import Logo from "../../components/Logo";
import { usePageMeta } from "../../seo";

const TASKS: IconName[] = ["tag", "plus", "alert"];

/**
 * The door to the owner's area: what it is for on one side (the site's own
 * black), the form on the other.
 */
export default function AdminSignIn() {
  usePageMeta("pages.admin.signin.title");
  const tasks = useList<string>("pages.admin.signin.tasks");
  const note = useContent<string>("pages.admin.signin.note");
  return (
    <main className="grid min-h-svh bg-ground font-body text-ink lg:grid-cols-2">
      <section className="flex flex-col justify-between gap-12 bg-ink p-8 text-ground lg:p-14">
        <Link to="/" aria-label={useContent<string>("site.name")}><Logo /></Link>
        <div>
          <div className="flex items-end gap-2 text-spark" aria-hidden="true"><Icon name="spark" size={24} /><Icon name="spark" size={24} /></div>
          <T k="pages.admin.signin.heading" as="h1" className="mt-6 text-[length:var(--size-h1)] leading-[1.1]" />
          <T k="pages.admin.signin.description" as="p" className="mt-6 max-w-[40ch] text-ground/70" />
          <ul className="mt-10 border-b border-ground/25">
            {tasks.map((_, i) => (
              <li key={i} className="flex items-center gap-3 border-t border-ground/25 py-4">
                <Icon name={TASKS[i] ?? "check"} size={20} className="text-spark" />
                <T k={`pages.admin.signin.tasks.${i}`} />
              </li>
            ))}
          </ul>
        </div>
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-ground/70 hover:text-ground">
          <Icon name="back" size={18} /><T k="pages.admin.signin.back" />
        </Link>
      </section>
      <section className="flex items-center justify-center p-8 lg:p-14">
        <div className="w-full max-w-sm">
          <SignInForm to="/admin" note={note} />
        </div>
      </section>
    </main>
  );
}
