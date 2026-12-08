import type { FestiveParticleKind } from '../components/FestiveIcons';

export type FestiveId =
  | 'navidad'
  | 'anonuevo'
  | 'sanvalentin'
  | 'patria'
  | 'primavera'
  | 'halloween';

export interface FestiveTheme {
  id: FestiveId;
  name: string;
  greeting: string;
  particleKinds: FestiveParticleKind[];
  accentColors: string[];
  garlandColors: string[];
  particleCount: number;
  minSize: number;
  maxSize: number;
}

export const FESTIVE_THEMES: Record<FestiveId, FestiveTheme> = {
  navidad: {
    id: 'navidad',
    name: 'Navidad y Fiestas',
    greeting: 'Felices Fiestas',
    particleKinds: ['tree', 'snowflake', 'tree', 'snowflake', 'sparkle'],
    accentColors: ['#e0e7ff', '#c4b5fd', '#fde68a', '#ffffff'],
    garlandColors: ['#ef4444', '#22c55e', '#facc15', '#a78bfa', '#38bdf8'],
    particleCount: 16,
    minSize: 16,
    maxSize: 24,
  },
  anonuevo: {
    id: 'anonuevo',
    name: 'Año Nuevo',
    greeting: '¡Feliz Año Nuevo!',
    particleKinds: ['sparkle'],
    accentColors: ['#fde047', '#c4b5fd', '#f472b6', '#ffffff'],
    garlandColors: ['#facc15', '#a78bfa', '#f472b6', '#38bdf8'],
    particleCount: 18,
    minSize: 12,
    maxSize: 20,
  },
  sanvalentin: {
    id: 'sanvalentin',
    name: 'San Valentín',
    greeting: 'Feliz Día de los Enamorados',
    particleKinds: ['heart'],
    accentColors: ['#f43f5e', '#ec4899', '#fb7185', '#c084fc'],
    garlandColors: ['#ec4899', '#f43f5e', '#c084fc'],
    particleCount: 14,
    minSize: 20,
    maxSize: 30,
  },
  patria: {
    id: 'patria',
    name: 'Fecha Patria',
    greeting: 'Viva la Patria',
    particleKinds: ['sun', 'sun', 'sparkle'],
    accentColors: ['#38bdf8', '#ffffff', '#facc15'],
    garlandColors: ['#38bdf8', '#ffffff', '#facc15', '#ffffff', '#38bdf8'],
    particleCount: 14,
    minSize: 20,
    maxSize: 28,
  },
  primavera: {
    id: 'primavera',
    name: 'Primavera',
    greeting: '¡Feliz Primavera!',
    particleKinds: ['flower', 'flower', 'sparkle'],
    accentColors: ['#f9a8d4', '#c4b5fd', '#86efac', '#fda4af'],
    garlandColors: ['#f472b6', '#a78bfa', '#4ade80', '#facc15'],
    particleCount: 14,
    minSize: 15,
    maxSize: 23,
  },
  halloween: {
    id: 'halloween',
    name: 'Halloween',
    greeting: 'Feliz Halloween',
    particleKinds: ['pumpkin', 'pumpkin', 'sparkle'],
    accentColors: ['#fb923c', '#a78bfa', '#facc15'],
    garlandColors: ['#f97316', '#8b5cf6', '#facc15', '#a855f7'],
    particleCount: 14,
    minSize: 20,
    maxSize: 28,
  },
};

/**
 * Detecta la festividad activa según la fecha actual o el parámetro de URL `?festive=<id>`
 * (útil para previsualizar cualquier época en cualquier momento del año).
 */
export function getActiveFestiveTheme(date: Date = new Date()): FestiveTheme | null {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get('festive')?.toLowerCase() as FestiveId | null;
    if (preview && preview in FESTIVE_THEMES) {
      return FESTIVE_THEMES[preview];
    }
  }

  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 12 && day === 31) || (month === 1 && day <= 6)) {
    return FESTIVE_THEMES.anonuevo;
  }
  if (month === 12 && day >= 1 && day <= 30) {
    return FESTIVE_THEMES.navidad;
  }
  if (month === 2 && day >= 12 && day <= 15) {
    return FESTIVE_THEMES.sanvalentin;
  }
  if ((month === 5 && day >= 24 && day <= 26) || (month === 7 && day >= 8 && day <= 10)) {
    return FESTIVE_THEMES.patria;
  }
  if (month === 9 && day >= 20 && day <= 26) {
    return FESTIVE_THEMES.primavera;
  }
  if ((month === 10 && day >= 25) || (month === 11 && day === 1)) {
    return FESTIVE_THEMES.halloween;
  }

  return null;
}
