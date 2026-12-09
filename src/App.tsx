import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer, Nav } from './components/Layout'
import { ToastProvider } from './components/Overlay'
import { StoreProvider } from './lib/store'
import { About } from './pages/About'
import { DishPage } from './pages/Dish'
import { Home } from './pages/Home'
import { LocationPage } from './pages/Location'
import { MenuPage } from './pages/Menu'
import { NotFound } from './pages/NotFound'
import { OurStoryPage } from './pages/OurStory'
import { ReviewsPage } from './pages/Reviews'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        window.setTimeout(() => el.scrollIntoView(), 60)
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="min-h-[70vh]"
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="menu/:slug" element={<DishPage />} />
          <Route path="reviews" element={<ReviewsPage />} />
          <Route path="about" element={<About />} />
          <Route path="our-story" element={<OurStoryPage />} />
          <Route path="location" element={<LocationPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider>
          <ToastProvider>
            <ScrollToTop />
            <Nav />
            <Pages />
            <Footer />
          </ToastProvider>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
