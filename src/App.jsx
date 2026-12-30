import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import Navigation from './components/Navigation'
import TerminalChatbot from './components/TerminalChatbot'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import MatrixRain from './components/MatrixRain'
import { useLanguage } from './contexts/LanguageContext'
import { PAGE_META, pageTitle } from './data/pageMeta'

// Ana sayfa dışındaki sayfalar açılınca insin
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Projects = lazy(() => import('./pages/Projects'))
const Contact = lazy(() => import('./pages/Contact'))
const ConcreteWebDemo = lazy(() => import('./pages/ConcreteWebDemo'))
const DCESOFCDemo = lazy(() => import('./pages/DCESOFCDemo'))
const GeoSocialDemo = lazy(() => import('./pages/GeoSocialDemo'))
const TakaslaPreview = lazy(() => import('./pages/TakaslaPreview'))
const CV = lazy(() => import('./pages/CV'))

function App() {
  const location = useLocation()
  const { lang, t } = useLanguage()
  const searchParams = new URLSearchParams(location.search)
  const isConcreteWebPresentation =
    (location.pathname === '/demos/concreteweb' || location.pathname === '/demos/flare') &&
    (searchParams.get('presentation') === '1' || searchParams.get('mode') === 'presentation')

  // Google Analytics page view tracking
  useEffect(() => {
    // Google Analytics varsa sayfa görüntüleme kaydı
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_path: window.location.pathname,
      })
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  // Blog posts set their own title in BlogPost
  useEffect(() => {
    const meta = PAGE_META[location.pathname.replace(/\/+$/, '') || '/']
    if (meta) document.title = pageTitle(meta.title[lang])
  }, [location.pathname, lang])

  // Yeni sayfa ortasından değil başından açılsın
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-terminal-bg">
        {!isConcreteWebPresentation && <MatrixRain />}
        {!isConcreteWebPresentation && <Navigation />}
        {!isConcreteWebPresentation && <TerminalChatbot />}
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <Suspense fallback={<p className="pt-32 text-center font-mono text-gray-400">{t.loading}</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/analytics" element={<Navigate to="/#analytics" replace />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/demos/concreteweb" element={<ConcreteWebDemo />} />
            <Route path="/demos/flare" element={<Navigate to={`/demos/concreteweb${location.search}`} replace />} />
            <Route path="/demos/dce-sofc" element={<DCESOFCDemo />} />
            <Route path="/demos/geosocial" element={<GeoSocialDemo />} />
            <Route path="/demos/takasla" element={<TakaslaPreview />} />
            <Route path="/games" element={<Navigate to="/" replace />} />
            <Route path="/cv" element={<CV />} />
          </Routes>
          </Suspense>
        </motion.div>
      </div>
    </ErrorBoundary>
  )
}

export default App
