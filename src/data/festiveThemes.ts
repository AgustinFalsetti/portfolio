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
  symbols: string[];
  accentColors: string[];
  garlandColors: string[];
  particleCount: number;
}

export const FESTIVE_THEMES: Record<FestiveId, FestiveTheme> = {
  navidad: {
    id: 'navidad',
    name: 'Navidad y Fiestas',
    greeting: 'Felices Fiestas',
    symbols: ['❄', '✦', '❅', '✧'],
    accentColors: ['#e0e7ff', '#c4b5fd', '#fde68a', '#ffffff'],
    garlandColors: ['#ef4444', '#22c55e', '#facc15', '#a78bfa', '#38bdf8'],
    particleCount: 16,
  },
  anonuevo: {
    id: 'anonuevo',
    name: 'Año Nuevo',
    greeting: '¡Feliz Año Nuevo!',
    symbols: ['✦', '✧', '★', '·'],
    accentColors: ['#fde047', '#c4b5fd', '#f472b6', '#ffffff'],
    garlandColors: ['#facc15', '#a78bfa', '#f472b6', '#38bdf8'],
    particleCount: 18,
  },
  sanvalentin: {
    id: 'sanvalentin',
    name: 'San Valentín',
    greeting: 'Feliz Día de los Enamorados',
    symbols: ['♥', '♡', '✦'],
    accentColors: ['#f472b6', '#fb7185', '#c4b5fd'],
    garlandColors: ['#ec4899', '#f43f5e', '#c084fc'],
    particleCount: 12,
  },
  patria: {
    id: 'patria',
    name: 'Fecha Patria',
    greeting: 'Viva la Patria',
    symbols: ['✦', '☀', '✧'],
    accentColors: ['#38bdf8', '#ffffff', '#facc15'],
    garlandColors: ['#38bdf8', '#ffffff', '#facc15', '#ffffff', '#38bdf8'],
    particleCount: 12,
  },
  primavera: {
    id: 'primavera',
    name: 'Primavera',
    greeting: '¡Feliz Primavera!',
    symbols: ['✿', '❀', '✦', '❁'],
    accentColors: ['#f9a8d4', '#c4b5fd', '#fde68a', '#86efac'],
    garlandColors: ['#f472b6', '#a78bfa', '#4ade80', '#facc15'],
    particleCount: 14,
  },
  halloween: {
    id: 'halloween',
    name: 'Halloween',
    greeting: 'Feliz Halloween',
    symbols: ['✦', '☾', '✧', '★'],
    accentColors: ['#fb923c', '#a78bfa', '#facc15'],
    garlandColors: ['#f97316', '#8b5cf6', '#facc15', '#a855f7'],
    particleCount: 14,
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

  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  // Año Nuevo: 31 dic al 6 ene
  if ((month === 12 && day === 31) || (month === 1 && day <= 6)) {
    return FESTIVE_THEMES.anonuevo;
  }

  // Navidad y Fiestas: 1 dic al 30 dic
  if (month === 12 && day >= 1 && day <= 30) {
    return FESTIVE_THEMES.navidad;
  }

  // San Valentín: 12 al 15 feb
  if (month === 2 && day >= 12 && day <= 15) {
    return FESTIVE_THEMES.sanvalentin;
  }

  // Fechas Patrias Argentina: 24-26 mayo y 8-10 julio
  if ((month === 5 && day >= 24 && day <= 26) || (month === 7 && day >= 8 && day <= 10)) {
    return FESTIVE_THEMES.patria;
  }

  // Día de la Primavera / Estudiante: 20 al 26 sep
  if (month === 9 && day >= 20 && day <= 26) {
    return FESTIVE_THEMES.primavera;
  }

  // Halloween: 25 oct al 1 nov
  if ((month === 10 && day >= 25) || (month === 11 && day === 1)) {
    return FESTIVE_THEMES.halloween;
  }

  return null;
}
