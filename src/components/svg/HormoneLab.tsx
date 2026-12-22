import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function HormoneLab({
  activeStep,
  playing,
  whatIfState,
  sex,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const dogChase = Boolean(whatIfState.dog_chase);
  const noIodine = Boolean(whatIfState.no_iodine);
  const noInsulin = Boolean(whatIfState.no_insulin);

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Endocrine Glands and Hormones Diagram"
    >
      {/* Torso Silhouette */}
      <g transform="translate(16, 4)">
        {/* Head & Neck */}
        <ellipse cx="96" cy="34" rx="22" ry="26" fill="#1E293B" stroke="#475569" strokeWidth="1.8" />
        <rect x="85" y="58" width="22" height="18" fill="#1E293B" />
        {/* Shoulders & Body */}
        <path
          d="M52 80 C52 72 140 72 140 80 L146 164 L126 232 L106 232 L98 176 L90 232 L70 232 L50 164 Z"
          fill="#1E293B"
          stroke={dogChase ? '#EF4444' : '#475569'}
          strokeWidth={dogChase ? 2.2 : 1.6}
        />

        {/* Bloodstream Highway (runs through torso) */}
        <path
          d="M96 48 L96 178 M96 108 L68 134 M96 108 L124 134 M96 168 L80 225 M96 168 L112 225"
          stroke={dogChase ? '#EF4444' : '#38BDF8'}
          strokeWidth={dogChase ? '3.5' : '2.2'}
          strokeDasharray={playing || dogChase ? '4 4' : undefined}
          opacity="0.7"
          className={playing || dogChase ? 'animate-dash-flow' : ''}
        />

        {/* Pituitary (brain base) */}
        <circle
          cx="96"
          cy="44"
          r={activeStep === 2 ? 6.5 : 5}
          fill="#A855F7"
          stroke="#E9D5FF"
          strokeWidth="1.2"
        />

        {/* Thyroid (neck) — visibly swells on No Iodine (Goitre) */}
        <ellipse
          cx="96"
          cy="70"
          rx={noIodine ? 17 : 10}
          ry={noIodine ? 11 : 5.5}
          fill={noIodine ? '#EF4444' : '#F59E0B'}
          stroke={noIodine ? '#FCA5A5' : '#FDE68A'}
          strokeWidth="1.5"
          className={noIodine ? 'animate-pulse' : ''}
        />
        {noIodine && (
          <text x="148" y="73" fill="#FCA5A5" fontSize="8.5" fontWeight="800">
            ← GOITRE!
          </text>
        )}

        {/* Heart indicator (speeds up in dog chase) */}
        <circle
          cx="104"
          cy="104"
          r="9"
          fill={dogChase ? '#EF4444' : '#E11D48'}
          className={dogChase ? 'animate-heartbeat' : ''}
          opacity="0.85"
        />

        {/* Adrenal Glands (above kidneys) */}
        <polygon
          points="77,128 84,120 88,128"
          fill={dogChase ? '#EF4444' : '#F97316'}
          stroke="#FED7AA"
          strokeWidth="1.2"
          className={dogChase ? 'animate-pulse' : ''}
        />
        <polygon
          points="104,128 109,120 116,128"
          fill={dogChase ? '#EF4444' : '#F97316'}
          stroke="#FED7AA"
          strokeWidth="1.2"
          className={dogChase ? 'animate-pulse' : ''}
        />
        {/* Kidneys below adrenals */}
        <ellipse cx="82" cy="136" rx="7" ry="10" fill="#7C2D12" opacity="0.7" />
        <ellipse cx="110" cy="136" rx="7" ry="10" fill="#7C2D12" opacity="0.7" />

        {/* Pancreas (below stomach) */}
        <ellipse
          cx="104"
          cy="122"
          rx="14"
          ry="5"
          fill={noInsulin ? '#EF4444' : '#22C55E'}
          stroke="#BBF7D0"
          strokeWidth="1.2"
          opacity={activeStep === 3 || noInsulin ? 1 : 0.7}
        />

        {/* Dynamic Sex Glands (global Male/Female toggle) */}
        {sex === 'female' ? (
          <g>
            <circle cx="80" cy="164" r="6" fill="#EC4899" stroke="#FBCFE8" strokeWidth="1.3" />
            <circle cx="112" cy="164" r="6" fill="#EC4899" stroke="#FBCFE8" strokeWidth="1.3" />
            <text x="96" y="182" textAnchor="middle" fill="#FBCFE8" fontSize="7" fontWeight="700">
              Ovaries
            </text>
          </g>
        ) : (
          <g>
            <circle cx="88" cy="176" r="5.5" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.3" />
            <circle cx="104" cy="176" r="5.5" fill="#38BDF8" stroke="#BAE6FD" strokeWidth="1.3" />
            <text x="96" y="193" textAnchor="middle" fill="#BAE6FD" fontSize="7" fontWeight="700">
              Testes
            </text>
          </g>
        )}

        {/* Skeletal Leg Glow during Dog Chase */}
        {dogChase && (
          <g>
            <rect x="74" y="194" width="12" height="34" rx="5" fill="#EF4444" opacity="0.8" />
            <rect x="106" y="194" width="12" height="34" rx="5" fill="#EF4444" opacity="0.8" />
            <text x="96" y="218" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="800">
              RUN!
            </text>
          </g>
        )}

        {/* Sugar cube flood inside blood when insulin OFF */}
        {noInsulin && (
          <g>
            {[
              [93, 92],
              [99, 108],
              [91, 146],
              [101, 158],
              [82, 204],
              [110, 210]
            ].map(([x, y], i) => (
              <rect
                key={i}
                x={x - 3}
                y={y - 3}
                width="6"
                height="6"
                rx="1"
                fill="#FACC15"
                stroke="#713F12"
                strokeWidth="0.8"
                className="animate-pulse"
              />
            ))}
          </g>
        )}
      </g>

      {/* Right Side Live Status Cards */}
      <g transform="translate(190, 24)">
        <rect x="0" y="0" width="156" height="58" rx="10" fill="#1E293B" stroke={dogChase ? '#EF4444' : '#334155'} strokeWidth="1.5" />
        <text x="10" y="16" fill={dogChase ? '#FCA5A5' : '#38BDF8'} fontSize="8.5" fontWeight="800">
          {dogChase ? 'EMERGENCY: DOG CHASE!' : 'FIGHT-OR-FLIGHT STATUS'}
        </text>
        <text x="10" y="30" fill="#E2E8F0" fontSize="7.5">
          Heart &amp; Breath: {dogChase ? 'FAST ⚡ (More O₂)' : 'Steady Normal'}
        </text>
        <text x="10" y="42" fill={dogChase ? '#FDE68A' : '#94A3B8'} fontSize="7.5">
          Gut/Skin Blood: {dogChase ? 'Reduced (diverted!)' : 'Normal'}
        </text>
        <text x="10" y="53" fill={dogChase ? '#86EFAC' : '#94A3B8'} fontSize="7.5">
          Leg Muscles: {dogChase ? 'HIGH Blood Surge!' : 'Resting'}
        </text>
      </g>

      <g transform="translate(190, 92)">
        <rect x="0" y="0" width="156" height="56" rx="10" fill="#1E293B" stroke={noIodine ? '#EF4444' : '#334155'} strokeWidth="1.5" />
        <text x="10" y="16" fill={noIodine ? '#FCA5A5' : '#F59E0B'} fontSize="8.5" fontWeight="800">
          THYROXIN &amp; PUBERTY
        </text>
        <text x="10" y="30" fill="#E2E8F0" fontSize="7.5">
          Iodine: {noIodine ? 'MISSING → GOITRE!' : 'OK (Iodised salt)'}
        </text>
        <text x="10" y="44" fill={sex === 'female' ? '#F9A8D4' : '#7DD3FC'} fontSize="7.5" fontWeight="700">
          Active: {sex === 'female' ? 'Ovaries → Oestrogen' : 'Testes → Testosterone'}
        </text>
      </g>

      <g transform="translate(190, 158)">
        <rect x="0" y="0" width="156" height="58" rx="10" fill="#1E293B" stroke={noInsulin ? '#EF4444' : '#22C55E'} strokeWidth="1.5" />
        <text x="10" y="16" fill={noInsulin ? '#FCA5A5' : '#86EFAC'} fontSize="8.5" fontWeight="800">
          {noInsulin ? 'DIABETES WARNING!' : 'FEEDBACK THERMOSTAT'}
        </text>
        <text x="10" y="30" fill="#E2E8F0" fontSize="7.5">
          Insulin: {noInsulin ? 'OFF — Sugar rising!' : 'ON when sugar high'}
        </text>
        <text x="10" y="44" fill="#FDE68A" fontSize="7.2">
          {noInsulin ? 'Yellow cubes flood blood' : 'Drops sugar → switches OFF'}
        </text>
      </g>

      {/* Interactive Hotspots */}
      <Hotspot
        id="pituitary"
        cx={112}
        cy={48}
        label="Pituitary Gland"
        detail="Secretes Growth Hormone for height & body development (deficiency → dwarfism)."
        active={selectedHotspot === 'pituitary'}
        color="#A855F7"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="thyroid"
        cx={112}
        cy={74}
        label="Thyroid Gland"
        detail="Uses iodine to make Thyroxin for carb, protein & fat metabolism. Low iodine → Goitre."
        active={selectedHotspot === 'thyroid'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="adrenal"
        cx={126}
        cy={128}
        label="Adrenal Glands"
        detail="Release Adrenaline straight into blood during fear/excitement for fast energy."
        active={selectedHotspot === 'adrenal'}
        color="#F97316"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="pancreas"
        cx={122}
        cy={126}
        label="Pancreas"
        detail="Makes Insulin to lower high blood sugar via a feedback mechanism."
        active={selectedHotspot === 'pancreas'}
        color="#22C55E"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="gonad"
        cx={sex === 'female' ? 128 : 120}
        cy={sex === 'female' ? 168 : 180}
        label={sex === 'female' ? 'Ovaries (Female)' : 'Testes (Male)'}
        detail={
          sex === 'female'
            ? 'Make oestrogen hormone driving puberty changes in girls.'
            : 'Make testosterone hormone driving puberty changes in boys.'
        }
        active={selectedHotspot === 'gonad'}
        color={sex === 'female' ? '#EC4899' : '#38BDF8'}
        onSelect={onSelectHotspot}
      />
    </svg>
  );
}
