import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Tonics from "./pages/Tonics";
import TonicPage from "./pages/Tonic";
import HowToOrder from "./pages/HowToOrder";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ContactDock from "./components/ContactDock";
import { Motion } from "./motion";

// The owner's area is its own bundle: a visitor to the site never downloads it.
const AdminSignIn = lazy(() => import("./pages/admin/SignIn"));
const AdminOverview = lazy(() => import("./pages/admin/Overview"));
const AdminTonics = lazy(() => import("./pages/admin/Tonics"));
const AdminTonicRecord = lazy(() => import("./pages/admin/TonicRecord"));
const AdminQuestions = lazy(() => import("./pages/admin/Questions"));
const AdminShop = lazy(() => import("./pages/admin/Shop"));

const later = (page: ReactNode) => <Suspense fallback={null}>{page}</Suspense>;

/** The public site's frame: the header, the page, the footer. The management area has its own. */
function PublicLayout() {
  useEffect(() => {
    document.documentElement.dataset.area = "site";
    return () => { delete document.documentElement.dataset.area; };
  }, []);
  return (
    <>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
      <SiteFooter />
      <ContactDock />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ground font-body text-ink">
      {/* The motion the owner chose, on every page: keep this one line. */}
      <Motion />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tonics" element={<Tonics />} />
          <Route path="/tonics/:id" element={<TonicPage />} />
          <Route path="/how-to-order" element={<HowToOrder />} />
          <Route path="/contact" element={<Contact />} />
          {/* An address the site does not have: keep this the last route. */}
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/admin/sign-in" element={later(<AdminSignIn />)} />
        <Route path="/admin" element={later(<AdminOverview />)} />
        <Route path="/admin/tonics" element={later(<AdminTonics />)} />
        <Route path="/admin/tonics/:id" element={later(<AdminTonicRecord />)} />
        <Route path="/admin/questions" element={later(<AdminQuestions />)} />
        <Route path="/admin/shop" element={later(<AdminShop />)} />
      </Routes>
    </div>
  );
}
