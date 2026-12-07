import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const ReadingProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;

      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      } else {
        setProgress(0);
      }
      setShowTop(scrollTop > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Barra de progreso de lectura (Heurística #1: Visibilidad del estado del sistema) */}
      <div
        role="progressbar"
        aria-label="Progreso de lectura de la página"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent pointer-events-none no-print"
      >
        <div
          className="h-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Botón Volver arriba (Heurística #3: Control y libertad + Ley de Fitts >= 44px) */}
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Volver al inicio de la página"
          title="Volver arriba"
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/30 flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0d0b14] cursor-pointer no-print"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
};
