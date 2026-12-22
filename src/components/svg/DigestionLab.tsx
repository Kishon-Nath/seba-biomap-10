import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function DigestionLab({
  activeStep,
  playing,
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const noMucus = Boolean(whatIfState.no_mucus);
  const noHcl = Boolean(whatIfState.no_hcl);
  const noBile = Boolean(whatIfState.no_bile);

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Human Alimentary Canal and Villi Diagram"
    >
      {/* Left: Alimentary Canal */}
      <text x="16" y="18" fill="#94A3B8" fontSize="8.8" fontWeight="700">
        ALIMENTARY CANAL (MOUTH → ANUS)
      </text>

      {/* Mouth */}
      <ellipse
        cx="95"
        cy="38"
        rx="20"
        ry="10"
        fill={activeStep === 0 ? '#0EA5E9' : '#334155'}
        fillOpacity={activeStep === 0 ? 0.55 : 0.7}
        stroke="#7DD3FC"
        strokeWidth="1.5"
      />
      <text x="95" y="41" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="700">
        Mouth
      </text>

      {/* Oesophagus (peristalsis tube) */}
      <path
        d="M95 48 L95 94"
        stroke={activeStep === 0 ? '#38BDF8' : '#64748B'}
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M95 50 L95 94"
        stroke="#F59E0B"
        strokeWidth="3"
        strokeDasharray={playing ? '5 7' : undefined}
        className={playing ? 'animate-dash-flow' : ''}
      />

      {/* Liver & Gall Bladder */}
      <path
        d="M52 100 C46 86 78 86 86 102 L72 118 C58 118 52 110 52 100 Z"
        fill={noBile ? '#64748B' : '#9A3412'}
        stroke={noBile ? '#EF4444' : '#FDBA74'}
        strokeWidth="1.5"
      />
      <text x="67" y="106" textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="700">
        Liver
      </text>
      <circle cx="78" cy="116" r="4.5" fill={noBile ? '#475569' : '#22C55E'} />

      {/* J-shaped Stomach */}
      <path
        d="M95 94 C122 92 142 108 134 132 C126 150 96 146 88 130 C84 120 88 106 95 94 Z"
        fill={noMucus ? '#7F1D1D' : '#1E3A8A'}
        fillOpacity="0.8"
        stroke={noMucus ? '#EF4444' : activeStep === 1 ? '#38BDF8' : '#60A5FA'}
        strokeWidth={noMucus ? 2.5 : 1.8}
      />
      {/* Mucus Green Wall */}
      {!noMucus && (
        <path
          d="M96 98 C118 96 135 110 128 129 C121 142 98 140 93 128"
          fill="none"
          stroke="#22C55E"
          strokeWidth="2.5"
          opacity="0.85"
        />
      )}
      {/* Acid Burn Holes when Mucus OFF */}
      {noMucus && (
        <g className="animate-pulse">
          <circle cx="118" cy="114" r="5" fill="#EF4444" />
          <circle cx="104" cy="128" r="4.5" fill="#EF4444" />
          <circle cx="122" cy="132" r="4" fill="#F97316" />
          <text x="112" y="124" textAnchor="middle" fill="#FFF" fontSize="6.5" fontWeight="800">
            BURN!
          </text>
        </g>
      )}
      {/* Pepsin Zzz when HCl OFF */}
      {noHcl && (
        <text x="114" y="118" textAnchor="middle" fill="#CBD5E1" fontSize="8" fontWeight="800">
          Pepsin Zzz
        </text>
      )}
      {!noMucus && !noHcl && (
        <text x="112" y="124" textAnchor="middle" fill="#E0F2FE" fontSize="7.2" fontWeight="700">
          Stomach
        </text>
      )}

      {/* Pancreas */}
      <ellipse cx="116" cy="149" rx="15" ry="5" fill="#CA8A04" stroke="#FDE047" strokeWidth="1" />
      <text x="116" y="151.5" textAnchor="middle" fill="#FFF" fontSize="5.8" fontWeight="700">
        Pancreas
      </text>

      {/* Large Intestine Frame */}
      <path
        d="M66 196 L66 158 L138 158 L138 206 L104 214 L104 232"
        fill="none"
        stroke={activeStep === 4 ? '#F59E0B' : '#475569'}
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Coiled Small Intestine */}
      <path
        d="M78 168 H126 M126 176 H78 M78 184 H126 M126 192 H78 M78 200 H120"
        fill="none"
        stroke={noBile ? '#FACC15' : activeStep === 3 ? '#22C55E' : '#F472B6'}
        strokeWidth={noBile ? '6' : '5'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {noBile && (
        <g>
          <circle cx="92" cy="176" r="6" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" />
          <circle cx="112" cy="186" r="7" fill="#FACC15" stroke="#713F12" strokeWidth="1.2" />
        </g>
      )}

      <text x="104" y="242" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontWeight="700">
        Anus
      </text>

      {/* Right Top: Zoomed-in Villi Absorption */}
      <g transform="translate(184, 24)">
        <rect x="0" y="0" width="162" height="96" rx="10" fill="#1E293B" stroke={activeStep === 3 ? '#22C55E' : '#334155'} strokeWidth="1.5" />
        <text x="81" y="14" textAnchor="middle" fill="#86EFAC" fontSize="8" fontWeight="800">
          ZOOM: FINGER-LIKE VILLI
        </text>
        {/* Villi waves */}
        <path
          d="M14 78 L14 48 Q24 22 34 48 L34 78 M42 78 L42 42 Q54 18 66 42 L66 78 M74 78 L74 44 Q86 20 98 44 L98 78 M106 78 L106 42 Q118 18 130 42 L130 78"
          fill="#F472B6"
          fillOpacity="0.35"
          stroke="#F472B6"
          strokeWidth="2"
        />
        {/* Absorbed nutrient dots */}
        {[24, 54, 86, 118].map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy={playing ? 46 : 56}
            r="3"
            fill={i % 2 === 0 ? '#22C55E' : '#38BDF8'}
            className={playing ? 'animate-pulse' : ''}
          />
        ))}
        <text x="81" y="90" textAnchor="middle" fill="#CBD5E1" fontSize="6.8">
          Huge surface area → absorbs into blood
        </text>
      </g>

      {/* Right Bottom: Fat Emulsification / Acid Status */}
      <g transform="translate(184, 130)">
        <rect x="0" y="0" width="162" height="86" rx="10" fill="#1E293B" stroke={noBile || noHcl || noMucus ? '#EF4444' : '#334155'} strokeWidth="1.5" />
        <text x="81" y="15" textAnchor="middle" fill={noBile ? '#FCA5A5' : '#FDE68A'} fontSize="8" fontWeight="800">
          {noBile ? 'NO BILE → GIANT FAT BLOBS!' : 'BILE + ENZYME CHECK'}
        </text>

        {noBile ? (
          <g>
            <circle cx="48" cy="48" r="18" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
            <text x="48" y="51" textAnchor="middle" fill="#422006" fontSize="7" fontWeight="800">
              BIG FAT
            </text>
            <text x="116" y="42" textAnchor="middle" fill="#FCA5A5" fontSize="7.5" fontWeight="700">
              Lipase bounces off!
            </text>
            <text x="116" y="56" textAnchor="middle" fill="#CBD5E1" fontSize="7">
              Food stays acidic
            </text>
          </g>
        ) : (
          <g>
            {[30, 44, 58, 36, 50, 64].map((x, i) => (
              <circle
                key={i}
                cx={x}
                cy={i < 3 ? 40 : 54}
                r="4.2"
                fill="#FACC15"
              />
            ))}
            <text x="116" y="42" textAnchor="middle" fill="#86EFAC" fontSize="7.5" fontWeight="700">
              Emulsified ✓
            </text>
            <text x="116" y="56" textAnchor="middle" fill="#7DD3FC" fontSize="7">
              Alkaline + Lipase OK
            </text>
          </g>
        )}
        <text x="81" y="76" textAnchor="middle" fill="#94A3B8" fontSize="6.7">
          Bile has NO enzymes (alkalises + splits fat)
        </text>
      </g>

      {/* Hotspots */}
      <Hotspot
        id="salivary"
        cx={112}
        cy={38}
        label="Mouth & Salivary Amylase"
        detail="Converts complex starch into simple sugar right inside your mouth."
        active={selectedHotspot === 'salivary'}
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="stomach"
        cx={116}
        cy={122}
        label="Stomach (HCl + Pepsin + Mucus)"
        detail="HCl makes medium acidic for pepsin to digest protein; mucus protects the wall."
        active={selectedHotspot === 'stomach'}
        color="#38BDF8"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="liver"
        cx={66}
        cy={102}
        label="Liver & Bile Juice"
        detail="Makes acidic food alkaline & emulsifies large fat globules (NO enzyme inside bile!)."
        active={selectedHotspot === 'liver'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="villi_dot"
        cx={264}
        cy={52}
        label="Small Intestine Villi"
        detail="Complete digestion finishes here; villi absorb glucose, amino acids & fatty acids."
        active={selectedHotspot === 'villi_dot'}
        color="#22C55E"
        onSelect={onSelectHotspot}
      />
    </svg>
  );
}
