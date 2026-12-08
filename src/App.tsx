import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ReadingProgress } from './components/ReadingProgress';
import { FestiveOverlay } from './components/FestiveOverlay';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Process } from './pages/Process';
import { Contact } from './pages/Contact';

// Gestión de scroll y foco en navegación SPA (WCAG 2.2 / Guía UX p. 32)
const RouteAccessibilityManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const main = document.getElementById('main-content');
    if (main) {
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return null;
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <RouteAccessibilityManager />
          <a href="#main-content" className="skip-link">
            Saltar al contenido principal
          </a>
          <ReadingProgress />
          <FestiveOverlay />
          <div className="flex flex-col min-h-screen bg-violet-50/40 dark:bg-[#0d0b14] text-slate-800 dark:text-slate-100 transition-colors duration-300">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre-mi" element={<About />} />
                <Route path="/proyectos" element={<Projects />} />
                <Route path="/proyectos/:slug" element={<ProjectDetail />} />
                <Route path="/proceso" element={<Process />} />
                <Route path="/contacto" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
