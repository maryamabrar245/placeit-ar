import React from 'react';

interface CharacterPortraitProps {
  characterId: string;
  className?: string;
}

const PALETTES: Record<
  string,
  { bg1: string; bg2: string; coat: string; accent: string; hair: string; skin: string; isFemale: boolean; glasses?: boolean; mustache?: boolean; hat?: boolean }
> = {
  detective: {
    bg1: '#2A1822',
    bg2: '#121118',
    coat: '#26212C',
    accent: '#C7A66A',
    hair: '#3A231E',
    skin: '#ECCBB8',
    isFemale: true,
    hat: true,
  },
  lady_evelyn: {
    bg1: '#351624',
    bg2: '#121118',
    coat: '#641E32',
    accent: '#E6CA8F',
    hair: '#6B4226',
    skin: '#F0D4C4',
    isFemale: true,
  },
  butler_arthur: {
    bg1: '#1A1C26',
    bg2: '#121118',
    coat: '#1A1A22',
    accent: '#D8D2C8',
    hair: '#B8B4AE',
    skin: '#E4C6B2',
    isFemale: false,
    mustache: true,
  },
  clara: {
    bg1: '#281B2C',
    bg2: '#121118',
    coat: '#4A2040',
    accent: '#F2EEE7',
    hair: '#B8B2BA',
    skin: '#ECD1C0',
    isFemale: true,
    glasses: true,
  },
  marco: {
    bg1: '#241B18',
    bg2: '#121118',
    coat: '#EAE6DF',
    accent: '#641E32',
    hair: '#241B19',
    skin: '#E0BA9E',
    isFemale: false,
    mustache: true,
  },
  leo: {
    bg1: '#19212B',
    bg2: '#121118',
    coat: '#243142',
    accent: '#C7A66A',
    hair: '#3A2D22',
    skin: '#E5C3AD',
    isFemale: false,
  },
  lord_arthur: {
    bg1: '#2B2016',
    bg2: '#121118',
    coat: '#3B232A',
    accent: '#C7A66A',
    hair: '#D6D0C8',
    skin: '#E4C5B2',
    isFemale: false,
    mustache: true,
    glasses: true,
  },
};

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  characterId,
  className = 'w-full h-full',
}) => {
  const p = PALETTES[characterId] || PALETTES.detective;

  return (
    <svg
      viewBox="0 0 220 260"
      className={className}
      role="img"
      aria-label={`Portrait of ${characterId}`}
    >
      <defs>
        <radialGradient id={`pbg_${characterId}`} cx="50%" cy="35%" r="72%">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </radialGradient>
      </defs>

      <rect width="220" height="260" fill={`url(#pbg_${characterId})`} />

      {/* Warm spotlight glow */}
      <circle cx="110" cy="110" r="80" fill="#C7A66A" opacity="0.08" />

      {/* Shoulders */}
      <path
        d={
          p.isFemale
            ? 'M28,260 C32,200 62,175 110,175 C158,175 188,200 192,260 Z'
            : 'M20,260 C25,195 58,172 110,172 C162,172 195,195 200,260 Z'
        }
        fill={p.coat}
      />

      {/* Collar & Tie/Brooch */}
      <polygon points="84,178 110,232 136,178 122,174 110,206 98,174" fill="#F2EEE7" opacity="0.92" />
      {p.isFemale ? (
        <circle cx="110" cy="202" r="6" fill={p.accent} stroke="#F2EEE7" strokeWidth="1.2" />
      ) : (
        <polygon points="105,184 115,184 113,230 110,238 107,230" fill={p.accent} />
      )}

      {/* Neck */}
      <rect x="96" y="148" width="28" height="32" rx="10" fill={p.skin} />

      {/* Back hair for female characters */}
      {p.isFemale && (
        <path d="M64,95 C56,140 60,172 74,192 L146,192 C160,172 164,140 156,95 Z" fill={p.hair} />
      )}

      {/* Face */}
      <path
        d="M75,86 C75,58 145,58 145,86 C145,126 132,154 110,158 C88,154 75,126 75,86 Z"
        fill={p.skin}
      />

      {/* Mustache */}
      {p.mustache && (
        <path d="M92,132 Q110,124 128,132 Q118,138 110,134 Q102,138 92,132 Z" fill={p.hair} />
      )}

      {/* Friendly Eyes & Smile */}
      <g>
        <path d="M84,101 Q93,96 102,100" stroke={p.hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M118,100 Q127,96 136,101" stroke={p.hair} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <ellipse cx="93" cy="110" rx="5.5" ry="3.4" fill="#FFF" />
        <ellipse cx="127" cy="110" rx="5.5" ry="3.4" fill="#FFF" />
        <circle cx="93" cy="110" r="2.7" fill="#1D1A21" />
        <circle cx="127" cy="110" r="2.7" fill="#1D1A21" />
        <circle cx="94" cy="109" r="0.9" fill="#FFF" />
        <circle cx="128" cy="109" r="0.9" fill="#FFF" />
      </g>

      <path d="M110,108 L108,124 L112,125" stroke="#8C6753" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M98,138 Q110,145 122,138" stroke={p.isFemale ? '#8C3245' : '#7D5849'} strokeWidth="2.3" fill="none" strokeLinecap="round" />

      {/* Glasses */}
      {p.glasses && (
        <g stroke="#C7A66A" strokeWidth="1.6" fill="rgba(255,255,255,0.08)">
          <circle cx="93" cy="110" r="11" />
          <circle cx="127" cy="110" r="11" />
          <line x1="104" y1="110" x2="116" y2="110" />
        </g>
      )}

      {/* Top Hair */}
      <path
        d="M69,95 C67,60 94,48 112,50 C138,52 151,66 150,95 C140,74 126,70 110,74 C94,70 78,78 69,95 Z"
        fill={p.hair}
      />

      {/* Detective Cap */}
      {p.hat && (
        <g>
          <path d="M68,74 C76,46 92,40 110,42 C128,40 144,46 152,74 Z" fill="#1F1C24" />
          <rect x="73" y="65" width="74" height="7" rx="2" fill="#641E32" />
          <ellipse cx="110" cy="74" rx="64" ry="10" fill="#17151C" stroke="#C7A66A" strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
};
