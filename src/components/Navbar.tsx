import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Download, Cpu } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Sobre mí', path: '/sobre-mi' },
    { name: 'Proyectos', path: '/proyectos' },
    { name: 'Proceso', path: '/proceso' },
    { name: 'Contacto', path: '/contacto' },
  ];

  // Cerrar menú móvil con tecla Escape (Heurística #3: Control y libertad)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Cerrar menú al cambiar de ruta
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/85 dark:bg-[#0d0b14]/90 border-b border-violet-100 dark:border-violet-950/80 transition-colors duration-200 no-print">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16">
          {/* Logo / Brand */}
          <Link
            to="/"
            aria-label="Agustín Falsetti — Ir al inicio"
            className="flex items-center gap-2.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-lg p-1 min-h-[44px]"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-white font-bold text-base sm:text-lg shadow-md shadow-violet-500/20 group-hover:scale-105 transition-transform">
              AF
            </div>
            <div className="min-w-0">
              <div className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-tight truncate group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                Agustín Falsetti
              </div>
              <div className="text-[11px] sm:text-xs text-violet-700 dark:text-violet-300 font-medium flex items-center gap-1 truncate">
                <Cpu className="w-3 h-3 shrink-0" aria-hidden="true" /> <span className="truncate">IoT &amp; Software</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2.5 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'bg-violet-100 dark:bg-violet-950/80 text-violet-800 dark:text-violet-200 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/30'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle & CV Download */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <a
              href="/CV-Agustin-Falsetti-2026.pdf"
              download="CV-Agustin-Falsetti-2026.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 active:scale-95 shadow-md shadow-violet-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Descargar CV</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-violet-100 dark:hover:bg-violet-950/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 cursor-pointer"
            >
              {isOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navegación móvil"
          className="md:hidden border-b border-violet-100 dark:border-violet-900 bg-white/95 dark:bg-[#120f1d]/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-1.5"
        >
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
                className={`flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-base font-medium ${
                  active
                    ? 'bg-violet-100 dark:bg-violet-950 text-violet-800 dark:text-violet-200 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-violet-50 dark:hover:bg-violet-950/40'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2">
            <a
              href="/CV-Agustin-Falsetti-2026.pdf"
              download="CV-Agustin-Falsetti-2026.pdf"
              className="w-full min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Descargar CV en PDF</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
