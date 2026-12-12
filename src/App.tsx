import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";

import { Footer, Nav } from "./components/Layout";
import { Home } from "./pages/Home";

const MenuPage = lazy(() => import("./pages/Menu").then((m) => ({ default: m.MenuPage })));
const ReviewsPage = lazy(() => import("./pages/Reviews").then((m) => ({ default: m.ReviewsPage })));
const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const OurStoryPage = lazy(() => import("./pages/OurStory").then((m) => ({ default: m.OurStoryPage })));
const LocationPage = lazy(() => import("./pages/Location").then((m) => ({ default: m.LocationPage })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        const timer = window.setTimeout(() => el.scrollIntoView(), 60);
        return () => window.clearTimeout(timer);
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <Nav />
          <main id="main" className="min-h-[70vh]">
            <Suspense fallback={<div className="min-h-[70vh]" aria-busy="true" />}>
              <Routes>
                <Route index element={<Home />} />
                <Route path="menu" element={<MenuPage />} />
                <Route path="reviews" element={<ReviewsPage />} />
                <Route path="about" element={<About />} />
                <Route path="our-story" element={<OurStoryPage />} />
                <Route path="location" element={<LocationPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}
