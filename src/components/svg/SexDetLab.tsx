import { useState } from 'react';
import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function SexDetLab({
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const reptileMode = Boolean(whatIfState.reptile_mode);
  const [pickedSperm, setPickedSperm] = useState<'X' | 'Y'>('Y');
  const [warmNest, setWarmNest] = useState(true);

  const isGirl = pickedSperm === 'X';

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Human Sex Determination XX vs XY Genetic Cross"
    >
      {reptileMode ? (
        <g transform="translate(18, 16)">
          <rect x="0" y="0" width="324" height="214" rx="14" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.8" />
          <text x="162" y="24" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="800">
            NON-GENETIC SEX: REPTILE EGG NEST (SEBA p. 146)
          </text>

          {/* Warm vs Cool clickable nest buttons inside SVG */}
          <g
            onClick={(e) => {
              e.stopPropagation();
              setWarmNest(true);
            }}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="28"
              y="46"
              width="124"
              height="38"
              rx="10"
              fill={warmNest ? '#EA580C' : '#1E293B'}
              stroke="#FB923C"
              strokeWidth="2"
            />
            <text x="90" y="69" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="800">
              ☀ WARM Nest (Tap)
            </text>
          </g>

          <g
            onClick={(e) => {
              e.stopPropagation();
              setWarmNest(false);
            }}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x="172"
              y="46"
              width="124"
              height="38"
              rx="10"
              fill={!warmNest ? '#0284C7' : '#1E293B'}
              stroke="#38BDF8"
              strokeWidth="2"
            />
            <text x="234" y="69" textAnchor="middle" fill="#FFF" fontSize="9.5" fontWeight="800">
              ❄ COOL Nest (Tap)
            </text>
          </g>

          {/* Egg visual */}
          <ellipse
            cx="162"
            cy="132"
            rx="34"
            ry="42"
            fill={warmNest ? '#FED7AA' : '#BAE6FD'}
            stroke={warmNest ? '#EA580C' : '#0284C7'}
            strokeWidth="3"
          />
          <text x="162" y="130" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">
            {warmNest ? 'Temp Shifts' : 'Temp Shifts'}
          </text>
          <text x="162" y="144" textAnchor="middle" fill="#0F172A" fontSize="8.5" fontWeight="700">
            {warmNest ? '→ Sex A (Warm)' : '→ Sex B (Cool)'}
          </text>

          <text x="162" y="196" textAnchor="middle" fill="#CBD5E1" fontSize="7.8" fontWeight="600">
            Some reptiles use egg temp • Snails can change sex!
          </text>
        </g>
      ) : (
        <g>
          {/* Mother (Left) */}
          <rect x="18" y="16" width="132" height="62" rx="12" fill="#831843" fillOpacity="0.6" stroke="#F472B6" strokeWidth="1.8" />
          <text x="84" y="34" textAnchor="middle" fill="#FBCFE8" fontSize="9" fontWeight="800">
            MOTHER (22 + XX)
          </text>
          <text x="84" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
            X     X
          </text>
          <text x="84" y="66" textAnchor="middle" fill="#F9A8D4" fontSize="7" fontWeight="700">
            Matched pair • ALWAYS gives X
          </text>

          {/* Father (Right) */}
          <rect x="210" y="16" width="132" height="62" rx="12" fill="#0C4A6E" fillOpacity="0.7" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="276" y="34" textAnchor="middle" fill="#BAE6FD" fontSize="9" fontWeight="800">
            FATHER (22 + XY)
          </text>
          <text x="276" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
            X     y
          </text>
          <text x="276" y="66" textAnchor="middle" fill="#7DD3FC" fontSize="7" fontWeight="700">
            Mismatched (Y is shorter)
          </text>

          {/* Cross Arrows */}
          <line x1="84" y1="78" x2="156" y2="148" stroke="#F472B6" strokeWidth="3" />
          <line
            x1={pickedSperm === 'X' ? 248 : 300}
            y1="130"
            x2="204"
            y2="148"
            stroke={pickedSperm === 'X' ? '#EC4899' : '#38BDF8'}
            strokeWidth="3"
          />

          {/* Mother's Egg Pill */}
          <circle cx="84" cy="112" r="20" fill="#EC4899" stroke="#FBCFE8" strokeWidth="2" />
          <text x="84" y="116" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="900">
            X
          </text>
          <text x="84" y="142" textAnchor="middle" fill="#F9A8D4" fontSize="6.8" fontWeight="700">
            Egg (100% X)
          </text>

          {/* Interactive Father Sperm Buttons (Tap X or Y!) */}
          <g
            onClick={(e) => {
              e.stopPropagation();
              setPickedSperm('X');
            }}
            style={{ cursor: 'pointer' }}
          >
            <circle
              cx="248"
              cy="112"
              r={pickedSperm === 'X' ? 21 : 17}
              fill={pickedSperm === 'X' ? '#EC4899' : '#1E293B'}
              stroke="#F9A8D4"
              strokeWidth="2.2"
            />
            <text x="248" y="116" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">
              X
            </text>
            <text x="248" y="142" textAnchor="middle" fill="#FBCFE8" fontSize="6.5" fontWeight="700">
              Tap X (50%)
            </text>
          </g>

          <g
            onClick={(e) => {
              e.stopPropagation();
              setPickedSperm('Y');
            }}
            style={{ cursor: 'pointer' }}
          >
            <circle
              cx="302"
              cy="112"
              r={pickedSperm === 'Y' ? 21 : 17}
              fill={pickedSperm === 'Y' ? '#38BDF8' : '#1E293B'}
              stroke="#7DD3FC"
              strokeWidth="2.2"
            />
            <text x="302" y="116" textAnchor="middle" fill={pickedSperm === 'Y' ? '#0F172A' : '#FFF'} fontSize="11" fontWeight="900">
              Y
            </text>
            <text x="302" y="142" textAnchor="middle" fill="#7DD3FC" fontSize="6.5" fontWeight="700">
              Tap Y (50%)
            </text>
          </g>

          {/* Resulting Zygote Box */}
          <rect
            x="92"
            y="150"
            width="176"
            height="64"
            rx="14"
            fill={isGirl ? '#831843' : '#0C4A6E'}
            stroke={isGirl ? '#F472B6' : '#38BDF8'}
            strokeWidth="2.5"
          />
          <text x="180" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
            Zygote: {isGirl ? 'X + X = XX (GIRL)' : 'X + Y = XY (BOY)'}
          </text>
          <text x="180" y="191" textAnchor="middle" fill="#FDE68A" fontSize="8" fontWeight="800">
            Probability: 50% Girl • 50% Boy
          </text>
          <text x="180" y="205" textAnchor="middle" fill="#E2E8F0" fontSize="6.8">
            Father&apos;s sperm decides — NEVER blame mother!
          </text>

          {/* Hotspots */}
          <Hotspot
            id="mother_xx"
            cx={34}
            cy={34}
            label="Mother (XX)"
            detail="Women have a perfect pair of X chromosomes. Every egg carries one X."
            active={selectedHotspot === 'mother_xx'}
            color="#EC4899"
            onSelect={onSelectHotspot}
          />
          <Hotspot
            id="father_xy"
            cx={326}
            cy={34}
            label="Father (XY)"
            detail="Men have a mismatched XY pair (Y is shorter). 50% sperm carry X, 50% carry Y."
            active={selectedHotspot === 'father_xy'}
            color="#38BDF8"
            onSelect={onSelectHotspot}
          />
        </g>
      )}
    </svg>
  );
}
