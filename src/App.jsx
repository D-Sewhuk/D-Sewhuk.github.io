import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router'
import Layout from './components/layout/Layout'
import { LightboxProvider } from './components/media/LightboxProvider'
import { useScrollMemory } from './hooks/useScrollMemory'
import About from './pages/About'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectPage from './pages/ProjectPage'
import StoryPage from './pages/StoryPage'

export default function App() {
  const location = useLocation()
  const restoreScroll = useScrollMemory()

  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <Layout>
          <AnimatePresence mode="wait" onExitComplete={restoreScroll}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/work/:slug" element={<ProjectPage />} />
              <Route path="/about" element={<About />} />
              <Route path="/about/:slug" element={<StoryPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </LightboxProvider>
    </MotionConfig>
  )
}
