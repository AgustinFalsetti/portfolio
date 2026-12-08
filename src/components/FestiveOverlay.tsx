import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, EyeOff } from 'lucide-react';
import { getActiveFestiveTheme } from '../data/festiveThemes';

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  symbol: string;
  color: string;
}

export const FestiveOverlay: React.FC = () => {
  const theme = useMemo(() => getActiveFestiveTheme(), []);
  const [enabled, setEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('festive-effects');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('festive-effects', String(enabled));
  }, [enabled]);

  // Partículas determinísticas para evitar saltos en re-renders
  const particles: Particle[] = useMemo(() => {
    if (!theme) return [];
    return Array.from({ length: theme.particleCount }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      return {
        id: i,
        left: ((i + 0.5) / theme.particleCount) * 96 + (seed % 4),
        size: 10 + (seed % 10),
        duration: 11 + (seed % 9),
        delay: -((seed % 15) * 0.9),
        opacity: 0.28 + ((seed % 4) * 0.1),
        symbol: theme.symbols[i % theme.symbols.length],
        color: theme.accentColors[i % theme.accentColors.length],
      };
    });
  }, [theme]);

  if (!theme) return null;

  return (
    <>
      {enabled && (
        <>
          {/* Guirnalda sutil de luces/colores en el borde superior (no obstruye clics) */}
          <div
            aria-hidden="true"
            className="fixed top-16 left-0 right-0 z-40 pointer-events-none overflow-hidden h-5 flex items-center justify-around px-4 no-print"
          >
            {Array.from({ length: 18 }).map((_, idx) => {
              const color = theme.garlandColors[idx % theme.garlandColors.length];
              return (
                <span
                  key={idx}
                  className="festive-bulb block w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 8px ${color}`,
                    animationDelay: `${(idx % 5) * 0.55}s`,
                  }}
                />
              );
            })}
          </div>

          {/* Partículas sutiles cayendo (se pausan automáticamente con prefers-reduced-motion) */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 pointer-events-none overflow-hidden select-none no-print"
          >
            {particles.map((p) => (
              <span
                key={p.id}
                className="festive-particle absolute -top-6"
                style={{
                  left: `${p.left}%`,
                  fontSize: `${p.size}px`,
                  color: p.color,
                  opacity: p.opacity,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  textShadow: '0 0 6px rgba(139, 92, 246, 0.35)',
                }}
              >
                {p.symbol}
              </span>
            ))}
          </div>
        </>
      )}

      {/* Control discreto para activar/desactivar cosméticos (Heurística #3: Control del usuario) */}
      <button
        type="button"
        onClick={() => setEnabled((prev) => !prev)}
        aria-pressed={enabled}
        aria-label={
          enabled
            ? `Desactivar decoración de ${theme.name}`
            : `Activar decoración de ${theme.name}`
        }
        title={
          enabled
            ? `${theme.greeting} — Clic para ocultar decoración`
            : `Mostrar decoración de ${theme.name}`
        }
        className="fixed bottom-6 left-6 z-40 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-full text-xs font-semibold bg-white/90 dark:bg-[#161324]/90 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/70 shadow-md backdrop-blur-md hover:bg-violet-50 dark:hover:bg-violet-950/80 transition-all cursor-pointer no-print"
      >
        {enabled ? (
          <>
            <Sparkles className="w-3.5 h-3.5 text-violet-500" aria-hidden="true" />
            <span className="hidden sm:inline">{theme.greeting}</span>
          </>
        ) : (
          <>
            <EyeOff className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span className="hidden sm:inline text-slate-500 dark:text-slate-400">
              Efectos ocultos
            </span>
          </>
        )}
      </button>
    </>
  );
};
