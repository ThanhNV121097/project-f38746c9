import { useEffect } from "react";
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
      </Routes>
    </div>
  );
}
