import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import GrainOverlay from "./components/GrainOverlay";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import RequestDemo from "./pages/RequestDemo";
import HowItWorks from "./pages/HowItWorks";
import PricingPage from "./pages/Pricing";
import Industries from "./pages/Industries";
import IndustryConstruction from "./pages/IndustryConstruction";
import IndustryManufacturing from "./pages/IndustryManufacturing";
import IndustryEngineering from "./pages/IndustryEngineering";
import IndustryAutoComponents from "./pages/IndustryAutoComponents";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** Normal public website — only rendered when launched=true */
export default function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <GrainOverlay />
      <Nav />
      <main>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />
            <Route
              path="/request-demo"
              element={
                <PageTransition>
                  <RequestDemo />
                </PageTransition>
              }
            />
            <Route
              path="/how-it-works"
              element={
                <PageTransition>
                  <HowItWorks />
                </PageTransition>
              }
            />
            <Route
              path="/pricing"
              element={
                <PageTransition>
                  <PricingPage />
                </PageTransition>
              }
            />
            <Route
              path="/industries"
              element={
                <PageTransition>
                  <Industries />
                </PageTransition>
              }
            />
            <Route
              path="/industries/construction"
              element={
                <PageTransition>
                  <IndustryConstruction />
                </PageTransition>
              }
            />
            <Route
              path="/industries/manufacturing"
              element={
                <PageTransition>
                  <IndustryManufacturing />
                </PageTransition>
              }
            />
            <Route
              path="/industries/engineering"
              element={
                <PageTransition>
                  <IndustryEngineering />
                </PageTransition>
              }
            />
            <Route
              path="/industries/auto-components"
              element={
                <PageTransition>
                  <IndustryAutoComponents />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}
