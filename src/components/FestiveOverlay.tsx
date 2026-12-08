import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, EyeOff } from 'lucide-react';
import { getActiveFestiveTheme } from '../data/festiveThemes';
import { FestiveIcon } from './FestiveIcons';
import type { FestiveParticleKind } from './FestiveIcons';

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  kind: FestiveParticleKind;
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
    const sizeRange = Math.max(1, theme.maxSize - theme.minSize + 1);
    return Array.from({ length: theme.particleCount }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      return {
        id: i,
        left: ((i + 0.5) / theme.particleCount) * 95 + (seed % 4),
        size: theme.minSize + (seed % sizeRange),
        duration: 11 + (seed % 9),
        delay: -((seed % 15) * 0.9),
        opacity: 0.45 + ((seed % 4) * 0.1),
        kind: theme.particleKinds[i % theme.particleKinds.length],
        color: theme.accentColors[i % theme.accentColors.length],
      };
    });
  }, [theme]);

  if (!theme) return null;

  return (
    <>
      {enabled && (
        <>
          {/* Guirnalda sutil de luces/colores en el borde superior */}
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

          {/* Partículas SVG sutiles cayendo */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-30 pointer-events-none overflow-hidden select-none no-print"
          >
            {particles.map((p) => (
              <span
                key={p.id}
                className="festive-particle absolute -top-8 inline-flex items-center justify-center"
                style={{
                  left: `${p.left}%`,
                  opacity: p.opacity,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15))',
                }}
              >
                <FestiveIcon kind={p.kind} size={p.size} color={p.color} />
              </span>
            ))}
          </div>
        </>
      )}

      {/* Control discreto para activar/desactivar cosméticos */}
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
