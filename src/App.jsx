import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import "./styles/index.css";

import { SECTION_IDS, marqueeItems } from "./lib/content";
import useActiveSection from "./hooks/useActiveSection";

import Seo from "./components/Seo";
import { buildOrganizationGraph, getRouteMetadata, ROUTES } from "./lib/seo";
import { faqs } from "./lib/content";
import SEOPage from "./pages/SEOPage";
import heroImage from "./assets/laptop-og.webp";
import companyLogo from "./assets/toplogo.webp";
import CursorGlow from "./components/CursorGlow";
import Loader from "./components/Loader";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/ui/Marquee";
import Statement from "./components/Statement";
import Services from "./components/Services";
import Work from "./components/Work";
import Stats from "./components/Stats";
import TechStrip from "./components/TechStrip";
import About from "./components/About";
import Process from "./components/Process";
import Faq from "./components/Faq";
import AdSlot from "./components/AdSlot";
import Contact from "./components/Contact";
import ContactModal from "./components/ContactModal";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export function HomePage() {
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  const openModal = useCallback(() => setModal(true), []);
  const closeModal = useCallback(() => setModal(false), []);
  const finishLoading = useCallback(() => setLoading(false), []);
  const seo = getRouteMetadata("/");
  const schema = buildOrganizationGraph(faqs, companyLogo);

  return (
    /* reducedMotion="user": people who turn off animations in their device settings get a calm site */
    <MotionConfig reducedMotion="user">
      <div className="app">
        <a className="skip-link" href="#main">Skip to content</a>
        <Seo {...seo} schema={schema} preloadImage={heroImage} />
        <CursorGlow />
        <AnimatePresence>{loading && <Loader onDone={finishLoading} />}</AnimatePresence>

        <ScrollProgress />
        <Navbar active={active} onStart={openModal} />

        <main id="main" tabIndex={-1}>
          <Hero onStart={openModal} ready={!loading} />
          <Marquee items={marqueeItems} />
          <Statement />
          <Services />
          <Work />
          <Stats />
          <TechStrip />
          <About />
          <Process />
          <Faq />
          <AdSlot />
          <Contact onStart={openModal} />
        </main>

        <Footer />
        <FloatingButtons />

        <AnimatePresence>{modal && <ContactModal onClose={closeModal} />}</AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export function NotFoundPage() {
  const seo = getRouteMetadata("/404");
  return (
    <>
      <Seo {...seo} />
      <main id="main" className="app" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "48px 24px", textAlign: "center" }}>
        <div>
          <h1>Page not found</h1>
          <p>The page you requested may have moved or no longer exists.</p>
          <a className="btn primary" href="/">Return to homepage</a>
        </div>
      </main>
    </>
  );
}

const pageComponent = (pageKey) => function RoutePage() {
  return <SEOPage pageKey={pageKey} />;
};

export const routes = [
  { path: "/", Component: HomePage },
  { path: "/404", Component: NotFoundPage },
  ...ROUTES.filter(({ page }) => page).map(({ path, page }) => ({
    path,
    Component: pageComponent(page),
  })),
  { path: "*", Component: NotFoundPage },
];
