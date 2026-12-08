import React from 'react';

export type FestiveParticleKind =
  | 'snowflake'
  | 'tree'
  | 'heart'
  | 'sun'
  | 'pumpkin'
  | 'flower'
  | 'sparkle';

interface FestiveIconProps {
  kind: FestiveParticleKind;
  size: number;
  color: string;
}

export const FestiveIcon: React.FC<FestiveIconProps> = ({ kind, size, color }) => {
  switch (kind) {
    case 'tree':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {/* Estrella superior */}
          <polygon points="12,1.5 13.1,3.9 15.7,4.2 13.8,5.9 14.3,8.4 12,7.1 9.7,8.4 10.2,5.9 8.3,4.2 10.9,3.9" fill="#facc15" />
          {/* Copa del arbolito */}
          <polygon points="12,5.5 6.5,12.5 9.2,12.5 5,18.5 19,18.5 14.8,12.5 17.5,12.5" fill="#16a34a" />
          {/* Esferas decorativas */}
          <circle cx="10.2" cy="11.2" r="1" fill="#ef4444" />
          <circle cx="14" cy="13.8" r="1" fill="#facc15" />
          <circle cx="9.2" cy="16" r="1" fill="#38bdf8" />
          <circle cx="14.6" cy="16.4" r="1" fill="#ef4444" />
          {/* Tronco */}
          <rect x="10.5" y="18.5" width="3" height="3.8" rx="0.6" fill="#92400e" />
        </svg>
      );

    case 'snowflake':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="4.9" y1="4.9" x2="19.1" y2="19.1" />
          <line x1="19.1" y1="4.9" x2="4.9" y2="19.1" />
          <circle cx="12" cy="12" r="2.2" fill={color} stroke="none" />
        </svg>
      );

    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );

    case 'sun':
      // Sol de Mayo (Bandera Argentina)
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          {/* Rayos rectos */}
          <g stroke="#eab308" strokeWidth="1.6" strokeLinecap="round">
            <line x1="16" y1="1.8" x2="16" y2="6.2" />
            <line x1="16" y1="25.8" x2="16" y2="30.2" />
            <line x1="1.8" y1="16" x2="6.2" y2="16" />
            <line x1="25.8" y1="16" x2="30.2" y2="16" />
            <line x1="5.9" y1="5.9" x2="9.1" y2="9.1" />
            <line x1="22.9" y1="22.9" x2="26.1" y2="26.1" />
            <line x1="26.1" y1="5.9" x2="22.9" y2="9.1" />
            <line x1="9.1" y1="22.9" x2="5.9" y2="26.1" />
          </g>
          {/* Rayos flamígeros intermedios */}
          <g stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round">
            <path d="M10.8 3.6 Q12 6.2 12.6 7.4" />
            <path d="M21.2 3.6 Q20 6.2 19.4 7.4" />
            <path d="M28.4 10.8 Q25.8 12 24.6 12.6" />
            <path d="M28.4 21.2 Q25.8 20 24.6 19.4" />
            <path d="M21.2 28.4 Q20 25.8 19.4 24.6" />
            <path d="M10.8 28.4 Q12 25.8 12.6 24.6" />
            <path d="M3.6 21.2 Q6.2 20 7.4 19.4" />
            <path d="M3.6 10.8 Q6.2 12 7.4 12.6" />
          </g>
          {/* Disco solar */}
          <circle cx="16" cy="16" r="6.4" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
          {/* Rasgos sutiles del Sol de Mayo */}
          <circle cx="13.8" cy="15" r="0.85" fill="#92400e" />
          <circle cx="18.2" cy="15" r="0.85" fill="#92400e" />
          <path d="M14 18.2 Q16 19.4 18 18.2" stroke="#92400e" strokeWidth="1" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'pumpkin':
      // Calabaza de Halloween con cara tallada iluminada
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
          {/* Tallo */}
          <path d="M13.5 3.5 C14 2 16 2 16.5 3.8 L15.5 6.8 L12.8 6.8 Z" fill="#15803d" />
          {/* Cuerpo de calabaza */}
          <ellipse cx="9.5" cy="15.8" rx="6.2" ry="8" fill="#ea580c" />
          <ellipse cx="18.5" cy="15.8" rx="6.2" ry="8" fill="#ea580c" />
          <ellipse cx="14" cy="16" rx="6.5" ry="8.4" fill="#f97316" />
          {/* Ojos triangulares tallados */}
          <polygon points="8.5,14 11.8,14 10.2,11" fill="#fef08a" />
          <polygon points="16.2,14 19.5,14 17.8,11" fill="#fef08a" />
          {/* Nariz tallada */}
          <polygon points="13,16.4 15,16.4 14,14.8" fill="#fef08a" />
          {/* Sonrisa tallada con dientes */}
          <path
            d="M8.5 18.2 Q11 21.5 14 21.5 Q17 21.5 19.5 18.2 L17.6 19.2 L16.2 18.4 L14.8 19.5 L13.2 18.5 L11.8 19.4 L10.2 18.5 Z"
            fill="#fef08a"
          />
        </svg>
      );

    case 'flower':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="6.5" r="3.5" fill={color} />
          <circle cx="17.2" cy="10.2" r="3.5" fill={color} />
          <circle cx="15.2" cy="16.3" r="3.5" fill={color} />
          <circle cx="8.8" cy="16.3" r="3.5" fill={color} />
          <circle cx="6.8" cy="10.2" r="3.5" fill={color} />
          <circle cx="12" cy="12" r="3" fill="#fde047" />
        </svg>
      );

    case 'sparkle':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
          <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
        </svg>
      );
  }
};
