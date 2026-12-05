import React from 'react';
import { LevelConfig, RoomHotspot } from '../../types/game';

interface MysteryRoomSceneProps {
  level: LevelConfig;
  activeSubRoom: 'main' | 'side';
  foundHotspots: string[];
  highlightedHotspotId: string | null;
  highContrastClues: boolean;
  onTapHotspot: (hotspot: RoomHotspot) => void;
}

const ROOM_COLORS: Record<
  LevelConfig['roomTheme'],
  { wall: string; floor: string; trim: string; accent: string; glow: string }
> = {
  bedroom: { wall: '#2A1822', floor: '#382019', trim: '#543326', accent: '#641E32', glow: '#E6B16A' },
  hallway: { wall: '#1E1D28', floor: '#2E221D', trim: '#4A3427', accent: '#641E32', glow: '#DFC086' },
  study: { wall: '#1C2220', floor: '#331F18', trim: '#4E3124', accent: '#5D232E', glow: '#E3B46F' },
  locked: { wall: '#1A1822', floor: '#261C18', trim: '#442C22', accent: '#641E32', glow: '#C7A66A' },
  dining: { wall: '#28171E', floor: '#2B1B18', trim: '#4A2E23', accent: '#752238', glow: '#F0B86E' },
  parlor: { wall: '#231926', floor: '#35221C', trim: '#53382A', accent: '#641E32', glow: '#F2C584' },
  office: { wall: '#181E28', floor: '#2A1E1A', trim: '#473226', accent: '#641E32', glow: '#B8D4EE' },
  attic: { wall: '#171722', floor: '#2B201A', trim: '#443226', accent: '#641E32', glow: '#C7D8F5' },
};

export const MysteryRoomScene: React.FC<MysteryRoomSceneProps> = ({
  level,
  activeSubRoom,
  foundHotspots,
  highlightedHotspotId,
  highContrastClues,
  onTapHotspot,
}) => {
  const palette = ROOM_COLORS[level.roomTheme];
  const visibleHotspots = level.hotspots.filter(
    (h) => (h.subRoom || 'main') === activeSubRoom
  );

  const renderHotspotVisual = (spot: RoomHotspot, isFound: boolean, isHinted: boolean) => {
    const cx = (spot.x / 100) * 800;
    const cy = (spot.y / 100) * 480;
    const strokeColor = isHinted
      ? '#FFF2B2'
      : highContrastClues
      ? '#FFD86B'
      : isFound
      ? '#6EC49A'
      : '#C7A66A';

    return (
      <g
        key={spot.id}
        transform={`translate(${cx}, ${cy})`}
        onClick={() => onTapHotspot(spot)}
        className="cursor-pointer group"
        role="button"
        tabIndex={0}
        aria-label={spot.name}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onTapHotspot(spot);
          }
        }}
      >
        {/* Generous invisible hit area */}
        <rect
          x={(-spot.width * 8) / 2}
          y={(-spot.height * 4.8) / 2}
          width={Math.max(66, spot.width * 8)}
          height={Math.max(58, spot.height * 4.8)}
          rx="12"
          fill="transparent"
        />

        {/* Hint or High-Contrast ring */}
        {(isHinted || highContrastClues) && !isFound && (
          <circle
            r="44"
            fill={isHinted ? 'rgba(255, 242, 178, 0.16)' : 'rgba(199, 166, 106, 0.10)'}
            stroke={strokeColor}
            strokeWidth={isHinted ? '2.5' : '1.5'}
            strokeDasharray="6 4"
          />
        )}

        {/* Specific charming illustration for each object type */}
        {spot.visualType === 'pillow' && (
          <g>
            <rect x="-38" y="-20" width="76" height="40" rx="12" fill="#8C2845" stroke={strokeColor} strokeWidth="2" />
            <rect x="-26" y="-12" width="52" height="24" rx="6" fill="none" stroke="#E6CA8F" strokeWidth="1.2" />
          </g>
        )}

        {spot.visualType === 'mirror' && (
          <g>
            <ellipse cx="0" cy="0" rx="40" ry="56" fill="#233042" stroke="#C7A66A" strokeWidth="5" />
            <line x1="-18" y1="-26" x2="12" y2="12" stroke="#D5E4F5" strokeWidth="2.5" opacity="0.45" />
            <line x1="-10" y1="8" x2="8" y2="26" stroke="#D5E4F5" strokeWidth="2" opacity="0.35" />
          </g>
        )}

        {spot.visualType === 'jewelry_box' && (
          <g>
            <rect x="-38" y="-18" width="76" height="36" rx="5" fill="#4A1A28" stroke={strokeColor} strokeWidth="2.2" />
            <rect x="-42" y="-22" width="84" height="10" rx="3" fill="#641E32" stroke="#C7A66A" strokeWidth="1.5" />
            <circle cx="-16" cy="-4" r="4" fill="#DC3E55" />
            <circle cx="0" cy="-4" r="4" fill="#4A90E2" />
            <circle cx="16" cy="-4" r="4" fill="#42B883" />
          </g>
        )}

        {spot.visualType === 'desk_note' && (
          <g transform="rotate(-6)">
            <rect x="-30" y="-20" width="60" height="40" rx="3" fill="#EFE7D6" stroke={strokeColor} strokeWidth="2" />
            <line x1="-20" y1="-8" x2="18" y2="-8" stroke="#641E32" strokeWidth="2" />
            <line x1="-20" y1="2" x2="14" y2="2" stroke="#5A524C" strokeWidth="1.8" />
            <line x1="-20" y1="11" x2="8" y2="11" stroke="#5A524C" strokeWidth="1.8" />
          </g>
        )}

        {spot.visualType === 'rug' && (
          <g>
            <polygon points="-48,14 48,14 34,-14 -34,-14" fill="#5E1D30" stroke={strokeColor} strokeWidth="2" />
            <path d="M24,14 Q36,4 44,12" fill="#D5B87A" stroke="#101014" strokeWidth="1" />
          </g>
        )}

        {spot.visualType === 'clock' && (
          <g>
            <rect x="-34" y="-96" width="68" height="192" rx="8" fill="#3B2118" stroke={strokeColor} strokeWidth="2.4" />
            <circle cx="0" cy="-48" r="24" fill="#F2EEE7" stroke="#C7A66A" strokeWidth="3" />
            <line x1="0" y1="-48" x2="0" y2="-62" stroke="#101014" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="0" y1="-48" x2="11" y2="-48" stroke="#641E32" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="-18" y="-8" width="36" height="72" rx="4" fill="#1B1210" stroke="#C7A66A" strokeWidth="1.5" />
            <circle cx="0" cy="44" r="9" fill="#C7A66A" />
          </g>
        )}

        {spot.visualType === 'torn_paper' && (
          <g transform="rotate(8)">
            <polygon points="-24,-18 22,-14 18,18 -20,14" fill="#EFE7D6" stroke={strokeColor} strokeWidth="2" />
            <line x1="-14" y1="-5" x2="12" y2="-3" stroke="#4D453E" strokeWidth="2" />
            <line x1="-14" y1="5" x2="8" y2="7" stroke="#4D453E" strokeWidth="2" />
          </g>
        )}

        {spot.visualType === 'envelope' && (
          <g>
            <rect x="-36" y="-22" width="72" height="44" rx="4" fill="#EAE0CE" stroke={strokeColor} strokeWidth="2" />
            <polyline points="-36,-22 0,4 36,-22" fill="none" stroke="#B7A88E" strokeWidth="2" />
            <circle cx="0" cy="3" r="7" fill="#7D2036" />
          </g>
        )}

        {spot.visualType === 'brass_key' && (
          <g transform="rotate(-18)">
            <circle cx="-14" cy="0" r="10" fill="none" stroke="#E8C67B" strokeWidth="3.5" />
            <line x1="-4" y1="0" x2="24" y2="0" stroke="#E8C67B" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="14" y1="0" x2="14" y2="8" stroke="#E8C67B" strokeWidth="3" />
            <line x1="21" y1="0" x2="21" y2="8" stroke="#E8C67B" strokeWidth="3" />
          </g>
        )}

        {spot.visualType === 'secret_door' && (
          <g>
            <rect x="-54" y="-96" width="108" height="192" rx="6" fill="#2F1B15" stroke={strokeColor} strokeWidth="2.5" />
            <rect x="-44" y="-76" width="22" height="48" fill="#7D243C" stroke="#C7A66A" strokeWidth="1" />
            <rect x="-18" y="-76" width="22" height="48" fill="#C7A66A" stroke="#101014" strokeWidth="1" />
            <rect x="8" y="-76" width="22" height="48" fill="#233754" stroke="#C7A66A" strokeWidth="1" />
            <rect x="-44" y="0" width="88" height="72" fill="#221310" stroke="#543326" strokeWidth="1.5" />
            <circle cx="34" cy="24" r="6" fill="#C7A66A" />
          </g>
        )}

        {spot.visualType === 'umbrella' && (
          <g transform="rotate(10)">
            <path d="M-10,-46 Q0,-56 10,-46 L4,38 L-4,38 Z" fill="#25364C" stroke={strokeColor} strokeWidth="2" />
            <path d="M0,38 L0,52 Q0,60 -8,58" fill="none" stroke="#C7A66A" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="-12" cy="48" r="3" fill="#7FB5E8" />
            <circle cx="8" cy="54" r="2.5" fill="#7FB5E8" />
          </g>
        )}

        {spot.visualType === 'boots' && (
          <g>
            <path d="M-28,-12 L-10,-12 L-10,10 L6,10 L6,18 L-28,18 Z" fill="#2C1B17" stroke={strokeColor} strokeWidth="2" />
            <path d="M4,-12 L22,-12 L22,10 L36,10 L36,18 L4,18 Z" fill="#2C1B17" stroke={strokeColor} strokeWidth="2" />
            <circle cx="-16" cy="14" r="2" fill="#F2EEE7" />
            <circle cx="16" cy="14" r="2" fill="#F2EEE7" />
          </g>
        )}

        {spot.visualType === 'ticket' && (
          <g>
            <rect x="-42" y="-22" width="84" height="44" rx="6" fill="#F0E7D6" stroke={strokeColor} strokeWidth="2.2" />
            <line x1="-28" y1="-8" x2="28" y2="-8" stroke="#641E32" strokeWidth="2.5" />
            <line x1="-28" y1="3" x2="22" y2="3" stroke="#2D2926" strokeWidth="2" />
            <line x1="-28" y1="12" x2="14" y2="12" stroke="#2D2926" strokeWidth="2" />
          </g>
        )}

        {spot.visualType === 'jewelry_stand' && (
          <g>
            <path d="M-18,28 L18,28 L0,-24 Z" fill="#4A1A28" stroke={strokeColor} strokeWidth="2" />
            <circle cx="0" cy="-28" r="6" fill="#C7A66A" />
          </g>
        )}

        {spot.visualType === 'pearl' && (
          <g>
            <circle cx="0" cy="0" r="11" fill="#F4F0E8" stroke={strokeColor} strokeWidth="2.5" />
            <circle cx="-3" cy="-3" r="3" fill="#FFF" />
          </g>
        )}

        {spot.visualType === 'cat_basket' && (
          <g>
            <ellipse cx="0" cy="10" rx="46" ry="26" fill="#7C5232" stroke={strokeColor} strokeWidth="2.4" />
            <ellipse cx="0" cy="2" rx="38" ry="14" fill="#641E32" />
            <circle cx="-10" cy="-2" r="11" fill="#D5A66B" />
            <polygon points="-18,-10 -13,-20 -7,-11" fill="#D5A66B" />
            <polygon points="-6,-11 0,-20 2,-10" fill="#D5A66B" />
            <path d="M4,4 Q18,-2 26,8" fill="none" stroke="#F4F0E8" strokeWidth="3.5" strokeDasharray="4 3" />
          </g>
        )}

        {spot.visualType === 'calendar' && (
          <g>
            <rect x="-32" y="-32" width="64" height="64" rx="4" fill="#F2EEE7" stroke={strokeColor} strokeWidth="2" />
            <rect x="-32" y="-32" width="64" height="16" rx="4" fill="#641E32" />
            <text x="0" y="-20" textAnchor="middle" fill="#F2EEE7" fontSize="9" fontWeight="bold">
              JULY
            </text>
            <text x="0" y="14" textAnchor="middle" fill="#101014" fontSize="22" fontWeight="bold">
              14
            </text>
            <circle cx="0" cy="7" r="16" fill="none" stroke="#C7A66A" strokeWidth="2.5" />
          </g>
        )}

        {spot.visualType === 'collar' && (
          <g>
            <rect x="-30" y="-14" width="60" height="28" rx="6" fill="#C7A66A" stroke={strokeColor} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fill="#101014" fontSize="12" fontWeight="bold">
              07-14
            </text>
          </g>
        )}

        {spot.visualType === 'phone' && (
          <g>
            <rect x="-22" y="-36" width="44" height="72" rx="7" fill="#161820" stroke={strokeColor} strokeWidth="2.5" />
            <rect x="-17" y="-28" width="34" height="52" rx="3" fill="#23344A" />
            <circle cx="0" cy="30" r="3" fill="#C7A66A" />
            <circle cx="0" cy="-6" r="7" fill="none" stroke="#C7A66A" strokeWidth="2" />
          </g>
        )}

        {spot.visualType === 'painting' && (
          <g>
            <rect x="-42" y="-54" width="84" height="108" rx="4" fill="#241918" stroke="#C7A66A" strokeWidth="5" />
            <circle cx="0" cy="-14" r="16" fill="#C7A66A" opacity="0.55" />
            <ellipse cx="0" cy="24" rx="24" ry="20" fill="#641E32" opacity="0.7" />
          </g>
        )}

        {spot.visualType === 'locket' && (
          <g>
            <circle cx="0" cy="4" r="16" fill="#E3BC6C" stroke={strokeColor} strokeWidth="2.5" />
            <circle cx="0" cy="4" r="10" fill="#641E32" />
            <path d="M-8,-12 Q0,-26 8,-12" fill="none" stroke="#E3BC6C" strokeWidth="2.5" />
          </g>
        )}

        {spot.visualType === 'trunk' && (
          <g>
            <rect x="-54" y="-32" width="108" height="64" rx="8" fill="#46261C" stroke={strokeColor} strokeWidth="2.6" />
            <rect x="-54" y="-8" width="108" height="12" fill="#C7A66A" opacity="0.85" />
            <circle cx="0" cy="-2" r="9" fill="#641E32" stroke="#F2EEE7" strokeWidth="1.5" />
          </g>
        )}

        {/* Clear Label Chip below object */}
        <g transform={`translate(0, ${spot.visualType === 'clock' || spot.visualType === 'secret_door' ? 112 : 44})`}>
          <rect
            x="-66"
            y="-11"
            width="132"
            height="22"
            rx="11"
            fill={isFound ? '#173026' : '#121218'}
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            fill={isFound ? '#9CD6B9' : '#F2EEE7'}
            fontSize="10.5"
            fontWeight="600"
          >
            {isFound ? `✓ ${spot.name}` : spot.name}
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 800 480"
      className="w-full h-full select-none rounded-2xl border border-[#C7A66A]/30 shadow-2xl bg-[#121118]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`roomGlow_${level.id}`} cx="50%" cy="28%" r="65%">
          <stop offset="0%" stopColor={palette.glow} stopOpacity="0.28" />
          <stop offset="70%" stopColor={palette.wall} stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0C0B10" stopOpacity="0.92" />
        </radialGradient>
      </defs>

      {/* Walls & Floor */}
      <rect width="800" height="330" fill={palette.wall} />
      <rect y="330" width="800" height="150" fill={palette.floor} />
      <rect y="318" width="800" height="14" fill={palette.trim} />

      {/* Decorative Window & Moonlight */}
      <rect x="345" y="42" width="110" height="170" rx="55" fill="#172235" stroke="#C7A66A" strokeWidth="4" opacity="0.7" />
      <circle cx="415" cy="96" r="18" fill="#F2EEE7" opacity="0.22" />
      <line x1="400" y1="42" x2="400" y2="212" stroke="#1F1A22" strokeWidth="4" />
      <line x1="345" y1="130" x2="455" y2="130" stroke="#1F1A22" strokeWidth="4" />

      {/* Room Furniture Silhouettes (non-interactive atmosphere) */}
      {level.roomTheme === 'bedroom' && (
        <g opacity="0.88">
          <rect x="65" y="210" width="230" height="130" rx="8" fill="#46261E" />
          <rect x="75" y="240" width="210" height="90" rx="8" fill="#641E32" />
          <rect x="490" y="220" width="220" height="115" rx="6" fill="#3B211A" />
        </g>
      )}
      {level.roomTheme === 'hallway' && (
        <g opacity="0.88">
          <rect x="105" y="265" width="175" height="80" rx="6" fill="#3F241B" />
          <ellipse cx="480" cy="395" rx="220" ry="38" fill="#52192A" />
        </g>
      )}
      {(level.roomTheme === 'study' || level.roomTheme === 'office') && (
        <g opacity="0.88">
          <rect x="95" y="245" width="610" height="105" rx="8" fill="#3B211A" />
          <rect x="520" y="75" width="180" height="170" rx="4" fill="#2A1713" />
        </g>
      )}
      {level.roomTheme === 'locked' && (
        <g opacity="0.88">
          <rect x="90" y="255" width="175" height="90" rx="6" fill="#3B2219" />
          <ellipse cx="620" cy="340" rx="34" ry="20" fill="#214E36" />
        </g>
      )}
      {level.roomTheme === 'dining' && (
        <g opacity="0.88">
          <rect x="190" y="240" width="420" height="105" rx="10" fill="#3C221A" />
          <rect x="200" y="240" width="400" height="22" fill="#EFE7D6" opacity="0.22" />
        </g>
      )}
      {level.roomTheme === 'parlor' && (
        <g opacity="0.88">
          <rect x="110" y="230" width="210" height="110" rx="10" fill="#4F1A2B" />
          <ellipse cx="440" cy="390" rx="230" ry="42" fill="#461B2A" />
        </g>
      )}
      {level.roomTheme === 'attic' && (
        <g opacity="0.88">
          <polygon points="0,0 180,0 0,180" fill="#100F16" />
          <polygon points="800,0 620,0 800,180" fill="#100F16" />
          <rect x="260" y="270" width="280" height="80" rx="8" fill="#331E17" />
        </g>
      )}

      {/* Ambient Warm Lighting Wash */}
      <rect width="800" height="480" fill={`url(#roomGlow_${level.id})`} pointerEvents="none" />

      {/* Interactive Hotspots */}
      {visibleHotspots.map((spot) =>
        renderHotspotVisual(
          spot,
          foundHotspots.includes(spot.id),
          highlightedHotspotId === spot.id
        )
      )}
    </svg>
  );
};
