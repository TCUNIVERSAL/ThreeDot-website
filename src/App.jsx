import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import ScrollToTop from './components/ScrollToTop';
import Preloader from './components/Preloader';
import PageTransition from './components/PageTransition';
import Home from './pages/Home'; // Eagerly loaded for fastest initial paint
import 'lenis/dist/lenis.css';

// Lazy-loaded routes for code splitting
const Work = lazy(() => import('./pages/Work'));
const Services = lazy(() => import('./pages/Services'));
const Process = lazy(() => import('./pages/Process'));
const About = lazy(() => import('./pages/About'));
const Insights = lazy(() => import('./pages/Insights'));
const Contact = lazy(() => import('./pages/Contact'));

// Minimal loading fallback
const PageFallback = () => (
  <div className="min-h-screen bg-[var(--parchment)] flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-[var(--gold)] border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function App() {
  return (
    <Router>
      <Preloader />
      <ScrollToTop />
      <ReactLenis
        root
        options={{
          lerp: 0.08,
          duration: 1.2,
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.2,
          infinite: false,
          syncTouch: false,
        }}
      >
        <PageTransition>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/cases" element={<Work />} />
              <Route path="/services" element={<Services />} />
              <Route path="/process" element={<Process />} />
              <Route path="/about" element={<About />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/blog" element={<Insights />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </PageTransition>
      </ReactLenis>
    </Router>
  );
}
