import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function RespirationLab({
  activeStep,
  playing,
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const noCartilage = Boolean(whatIfState.no_cartilage);
  const sprintCramp = Boolean(whatIfState.sprint_cramp);
  const noHaemoglobin = Boolean(whatIfState.no_haemoglobin);

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Lungs, Alveoli and 3-Pathway Respiration Diagram"
    >
      {/* UPPER PANEL: Trachea + Lungs + Alveoli */}
      <g transform="translate(0, 2)">
        <text x="14" y="14" fill="#94A3B8" fontSize="8.5" fontWeight="700">
          LUNGS &amp; TRACHEA
        </text>

        {/* Trachea */}
        <rect
          x={noCartilage ? 79 : 73}
          y="20"
          width={noCartilage ? 6 : 18}
          height="42"
          rx="4"
          fill={noCartilage ? '#EF4444' : '#334155'}
          stroke={noCartilage ? '#FCA5A5' : '#94A3B8'}
          strokeWidth="1.4"
        />
        {/* C-shaped Cartilage Rings */}
        {!noCartilage &&
          [26, 34, 42, 50, 58].map((y) => (
            <line key={y} x1="72" y1={y} x2="92" y2={y} stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          ))}
        {noCartilage && (
          <text x="128" y="43" fill="#FCA5A5" fontSize="7.5" fontWeight="800">
            COLLAPSED!
          </text>
        )}

        {/* Bronchi */}
        <path d="M82 60 L54 78 M82 60 L110 78" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />

        {/* Left & Right Lungs */}
        <path
          d="M66 64 C40 62 28 84 32 108 C35 120 58 122 70 112 Z"
          fill="#EC4899"
          fillOpacity={noCartilage ? 0.25 : 0.45}
          stroke="#F472B6"
          strokeWidth="1.6"
        />
        <path
          d="M98 64 C124 62 136 84 132 108 C129 120 106 122 94 112 Z"
          fill="#EC4899"
          fillOpacity={noCartilage ? 0.25 : 0.45}
          stroke="#F472B6"
          strokeWidth="1.6"
        />
        {/* Diaphragm */}
        <path
          d={playing ? 'M32 126 Q82 124 132 126' : 'M32 124 Q82 114 132 124'}
          stroke="#F59E0B"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <text x="82" y="136" textAnchor="middle" fill="#FDE68A" fontSize="7" fontWeight="700">
          Diaphragm
        </text>

        {/* Zoom Alveoli & Haemoglobin Box (upper right) */}
        <g transform="translate(172, 16)">
          <rect x="0" y="0" width="174" height="106" rx="10" fill="#1E293B" stroke={activeStep === 1 || noHaemoglobin ? '#EF4444' : '#334155'} strokeWidth="1.5" />
          <text x="87" y="14" textAnchor="middle" fill="#F472B6" fontSize="8" fontWeight="800">
            ALVEOLI (~80 m²) + O₂ CARRIER
          </text>
          {/* Balloon Alveoli cluster */}
          <circle cx="38" cy="48" r="14" fill="#F472B6" fillOpacity="0.4" stroke="#F9A8D4" strokeWidth="1.5" />
          <circle cx="56" cy="40" r="12" fill="#F472B6" fillOpacity="0.4" stroke="#F9A8D4" strokeWidth="1.5" />
          <circle cx="58" cy="58" r="11" fill="#F472B6" fillOpacity="0.4" stroke="#F9A8D4" strokeWidth="1.5" />

          {/* Blood Capillary O2 track */}
          <path d="M72 48 L158 48" stroke="#EF4444" strokeWidth="8" strokeLinecap="round" opacity="0.4" />
          <circle
            cx={noHaemoglobin ? 82 : 122}
            cy="48"
            r="5.5"
            fill={noHaemoglobin ? '#94A3B8' : '#EF4444'}
            stroke="#FFF"
            strokeWidth="1"
          />
          <text x={noHaemoglobin ? 82 : 122} y="50.5" textAnchor="middle" fill="#FFF" fontSize="5.5" fontWeight="800">
            O₂
          </text>

          {noHaemoglobin ? (
            <g>
              <rect x="16" y="72" width="142" height="24" rx="6" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.2" />
              <text x="87" y="83" textAnchor="middle" fill="#FCA5A5" fontSize="8" fontWeight="800">
                ⏱ 3 YEARS TO REACH TOE!
              </text>
              <text x="87" y="92" textAnchor="middle" fill="#FFF" fontSize="6.5">
                Diffusion alone is too slow
              </text>
            </g>
          ) : (
            <text x="87" y="86" textAnchor="middle" fill="#86EFAC" fontSize="7.4" fontWeight="700">
              Haemoglobin (RBCs) rushes O₂ fast!
            </text>
          )}
        </g>
      </g>

      {/* LOWER PANEL: Interactive 3-Pathway Glucose (6C) -> Pyruvate (3C) */}
      <g transform="translate(10, 144)">
        <rect x="0" y="0" width="340" height="86" rx="10" fill="#0F172A" stroke={activeStep >= 2 ? '#38BDF8' : '#334155'} strokeWidth="1.5" />
        {/* Step 1 Glucose -> Pyruvate */}
        <rect x="8" y="28" width="54" height="30" rx="6" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.2" />
        <text x="35" y="42" textAnchor="middle" fill="#FFF" fontSize="7.2" fontWeight="800">
          Glucose
        </text>
        <text x="35" y="51" textAnchor="middle" fill="#BFDBFE" fontSize="6.5">
          (6C)
        </text>

        <line x1="62" y1="43" x2="78" y2="43" stroke="#38BDF8" strokeWidth="2" />

        <rect x="78" y="24" width="60" height="38" rx="6" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.4" />
        <text x="108" y="38" textAnchor="middle" fill="#FFF" fontSize="7.2" fontWeight="800">
          Pyruvate
        </text>
        <text x="108" y="48" textAnchor="middle" fill="#BAE6FD" fontSize="6.5">
          (3C)
        </text>
        <text x="108" y="57" textAnchor="middle" fill="#FDE68A" fontSize="5.8">
          Cytoplasm
        </text>

        {/* Branch lines */}
        <path d="M138 34 L162 16 M138 43 L162 43 M138 52 L162 70" stroke="#64748B" strokeWidth="1.6" />

        {/* Path 1: Yeast (no O2) */}
        <rect x="162" y="5" width="170" height="22" rx="5" fill="#1E293B" stroke="#F59E0B" strokeWidth="1" />
        <text x="168" y="18.5" fill="#FDE68A" fontSize="6.8" fontWeight="700">
          Yeast (no O₂): Ethanol (2C) + CO₂ + Energy
        </text>

        {/* Path 2: Muscle (lack of O2) — CRAMP lights up */}
        <rect
          x="162"
          y="32"
          width="170"
          height="22"
          rx="5"
          fill={sprintCramp ? '#7F1D1D' : '#1E293B'}
          stroke={sprintCramp ? '#EF4444' : '#94A3B8'}
          strokeWidth={sprintCramp ? 2 : 1}
          className={sprintCramp ? 'animate-pulse' : ''}
        />
        <text x="168" y="45.5" fill={sprintCramp ? '#FFFFFF' : '#CBD5E1'} fontSize="6.8" fontWeight="800">
          {sprintCramp ? 'CRAMP! Lactic acid (3C) build-up!' : 'Muscle (low O₂): Lactic acid (3C)'}
        </text>

        {/* Path 3: Mitochondria (with O2) */}
        <rect
          x="162"
          y="59"
          width="170"
          height="22"
          rx="5"
          fill={sprintCramp ? '#1E293B' : '#064E3B'}
          stroke={sprintCramp ? '#475569' : '#22C55E'}
          strokeWidth="1.4"
        />
        <text x="168" y="72.5" fill={sprintCramp ? '#64748B' : '#86EFAC'} fontSize="6.8" fontWeight="700">
          Mitochondria (O₂): CO₂ + H₂O + High ATP
        </text>
      </g>

      {/* Hotspots */}
      <Hotspot
        id="trachea"
        cx={82}
        cy={42}
        label="Rings of Cartilage"
        detail="Prevent the windpipe (trachea) from collapsing when air moves out."
        active={selectedHotspot === 'trachea'}
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="alveoli"
        cx={224}
        cy={50}
        label="Alveoli Air Sacs"
        detail="Balloon-like sacs (~80 m²) where O₂ enters blood and CO₂ leaves blood."
        active={selectedHotspot === 'alveoli'}
        color="#F472B6"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="mito"
        cx={318}
        cy={214}
        label="Mitochondria (Aerobic Site)"
        detail="Breaks pyruvate (3C) with oxygen into CO₂ (1C) + H₂O + large ATP energy."
        active={selectedHotspot === 'mito'}
        color="#22C55E"
        onSelect={onSelectHotspot}
      />
    </svg>
  );
}
