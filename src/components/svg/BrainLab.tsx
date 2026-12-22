import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function BrainLab({
  activeStep,
  playing,
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const cutSpinal = Boolean(whatIfState.cut_spinal);
  const disableCerebellum = Boolean(whatIfState.disable_cerebellum);
  const disableMedulla = Boolean(whatIfState.disable_medulla);

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Brain, Synapse and Reflex Arc Diagram"
    >
      <defs>
        <filter id="glowCyan">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Panel Labels */}
      <text x="14" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
        HUMAN BRAIN &amp; SPINAL CORD
      </text>
      <text x="205" y="18" fill="#94A3B8" fontSize="9" fontWeight="700">
        REFLEX ARC &amp; SYNAPSE
      </text>

      {/* Head Silhouette + Skull Box */}
      <path
        d="M36 96 C28 52 58 26 98 28 C134 30 156 54 152 88 C149 108 134 118 122 124 L118 148 L96 150 L92 126 C72 130 50 124 44 112 L34 106 Z"
        fill="#1E293B"
        stroke={activeStep === 3 ? '#38BDF8' : '#475569'}
        strokeWidth={activeStep === 3 ? 2.5 : 1.5}
      />

      {/* Fore-brain (Thinking, memory, hunger) */}
      <path
        d="M48 76 C50 42 84 32 118 40 C138 45 145 64 138 80 C128 84 112 80 96 84 C78 88 58 88 48 76 Z"
        fill={activeStep === 3 ? '#0EA5E9' : '#1D4ED8'}
        fillOpacity={activeStep === 3 ? 0.6 : 0.4}
        stroke="#38BDF8"
        strokeWidth="1.6"
      />
      <text x="95" y="62" textAnchor="middle" fill="#E0F2FE" fontSize="9" fontWeight="700">
        Fore-brain
      </text>

      {/* Mid-brain */}
      <ellipse cx="98" cy="88" rx="14" ry="7" fill="#6366F1" fillOpacity="0.65" stroke="#A5B4FC" strokeWidth="1" />

      {/* Cerebellum (Balance & Posture) */}
      <path
        d="M112 96 C126 92 138 98 136 110 C134 118 118 120 110 112 Z"
        fill={disableCerebellum ? '#EF4444' : '#22C55E'}
        fillOpacity={disableCerebellum ? 0.85 : 0.6}
        stroke={disableCerebellum ? '#FCA5A5' : '#86EFAC'}
        strokeWidth="1.6"
      />
      <text x="124" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="700">
        Cereb.
      </text>

      {/* Medulla & Pons */}
      <path
        d="M92 94 L106 94 L108 128 L94 128 Z"
        fill={disableMedulla ? '#EF4444' : '#F59E0B'}
        fillOpacity={disableMedulla ? 0.9 : 0.65}
        stroke={disableMedulla ? '#FCA5A5' : '#FDE68A'}
        strokeWidth="1.5"
        className={disableMedulla ? 'animate-pulse' : ''}
      />
      <text x="100" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="800">
        Med.
      </text>

      {/* Nose Olfactory Receptor glow */}
      <circle
        cx="38"
        cy="98"
        r={activeStep === 0 ? 6 : 3.5}
        fill="#F59E0B"
        opacity={activeStep === 0 ? 0.9 : 0.45}
      />

      {/* Spinal Cord down the left/center */}
      <line
        x1="101"
        y1="128"
        x2="101"
        y2="215"
        stroke={cutSpinal ? '#64748B' : '#38BDF8'}
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d={cutSpinal ? 'M101 128 L101 164 M101 180 L101 215' : 'M101 128 L101 215'}
        stroke={cutSpinal ? '#EF4444' : '#38BDF8'}
        strokeWidth="3.5"
        strokeDasharray={playing && !cutSpinal ? '5 4' : undefined}
        className={playing && !cutSpinal ? 'animate-dash-flow' : ''}
      />
      {cutSpinal && (
        <g>
          <rect x="82" y="164" width="38" height="15" rx="4" fill="#EF4444" />
          <text x="101" y="174.5" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="800">
            CUT ✂
          </text>
        </g>
      )}
      <text x="64" y="186" fill="#94A3B8" fontSize="8" fontWeight="600">
        Spinal
      </text>
      <text x="64" y="196" fill="#94A3B8" fontSize="8" fontWeight="600">
        Cord
      </text>

      {/* Medulla Alert Indicator */}
      {disableMedulla && (
        <g>
          <rect x="14" y="138" width="66" height="24" rx="6" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.5" />
          <text x="47" y="148.5" textAnchor="middle" fill="#FCA5A5" fontSize="7" fontWeight="800">
            BP / SALIVA
          </text>
          <text x="47" y="157.5" textAnchor="middle" fill="#FFF" fontSize="7.2" fontWeight="800">
            ALERT!
          </text>
        </g>
      )}

      {/* Mini Cyclist Balance Indicator (bottom left) */}
      <g transform="translate(22, 198)" className={disableCerebellum ? 'animate-wobble' : ''}>
        <line x1="-10" y1="26" x2="50" y2="26" stroke="#334155" strokeWidth="2" />
        <circle cx="8" cy="18" r="7" fill="none" stroke={disableCerebellum ? '#EF4444' : '#22C55E'} strokeWidth="2" />
        <circle cx="30" cy="18" r="7" fill="none" stroke={disableCerebellum ? '#EF4444' : '#22C55E'} strokeWidth="2" />
        <path d="M8 18 L18 8 L30 18 M18 8 L20 2" stroke="#E2E8F0" strokeWidth="2" fill="none" />
        <circle cx="20" cy="-2" r="3.5" fill={disableCerebellum ? '#FCA5A5' : '#86EFAC'} />
        <text x="19" y="37" textAnchor="middle" fill={disableCerebellum ? '#FCA5A5' : '#86EFAC'} fontSize="7.2" fontWeight="700">
          {disableCerebellum ? 'WOBBLE!' : 'Balanced Bike'}
        </text>
      </g>

      {/* Divider */}
      <line x1="176" y1="22" x2="176" y2="232" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* RIGHT TOP: Hot Pan (Tawa) Reflex Arc */}
      <g transform="translate(188, 28)">
        <rect x="0" y="0" width="160" height="98" rx="10" fill="#1E293B" stroke={activeStep === 2 ? '#38BDF8' : '#334155'} strokeWidth="1.5" />
        {/* Hot Tawa */}
        <path d="M12 68 Q28 76 44 68 L54 68" stroke="#EF4444" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M22 61 Q20 55 24 50 M30 61 Q28 53 33 48" stroke="#F59E0B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <text x="28" y="83" textAnchor="middle" fill="#FCA5A5" fontSize="7.5" fontWeight="700">
          Hot Tawa
        </text>

        {/* Arm + Spinal Relay Box */}
        <path
          d="M36 58 C52 28 96 22 132 36"
          stroke={cutSpinal ? '#EF4444' : '#38BDF8'}
          strokeWidth="2.5"
          fill="none"
          strokeDasharray={playing && !cutSpinal ? '5 3' : undefined}
          className={playing && !cutSpinal ? 'animate-dash-flow' : ''}
        />
        <text x="84" y="20" textAnchor="middle" fill="#7DD3FC" fontSize="7.2" fontWeight="700">
          Sensory →
        </text>

        <rect x="122" y="28" width="30" height="44" rx="7" fill="#0EA5E9" fillOpacity="0.25" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="137" y="48" textAnchor="middle" fill="#E0F2FE" fontSize="6.8" fontWeight="700">
          Relay
        </text>
        <text x="137" y="57" textAnchor="middle" fill="#E0F2FE" fontSize="6.5">
          Cord
        </text>

        <path
          d="M126 60 C98 70 68 62 52 50"
          stroke={cutSpinal ? '#64748B' : '#22C55E'}
          strokeWidth="2.5"
          fill="none"
          strokeDasharray={playing && !cutSpinal ? '5 3' : undefined}
          className={playing && !cutSpinal ? 'animate-dash-flow' : ''}
        />
        <text x="90" y="76" textAnchor="middle" fill="#86EFAC" fontSize="7.2" fontWeight="700">
          ← Motor (Pull Back!)
        </text>

        {cutSpinal && (
          <text x="82" y="48" textAnchor="middle" fill="#FCA5A5" fontSize="8" fontWeight="800">
            BLOCKED — BURNS!
          </text>
        )}

        {/* Hand marker */}
        <circle cx="38" cy="59" r="5" fill={cutSpinal ? '#EF4444' : '#F59E0B'} />
        <text x="80" y="92" textAnchor="middle" fill="#94A3B8" fontSize="6.8" fontWeight="600">
          {cutSpinal ? 'No signal crosses spinal break' : 'Fast reflex skips thinking brain'}
        </text>
      </g>

      {/* RIGHT BOTTOM: Zoomed-in Neuron & Synapse Gap */}
      <g transform="translate(188, 138)">
        <rect x="0" y="0" width="160" height="82" rx="10" fill="#1E293B" stroke={activeStep === 1 ? '#F59E0B' : '#334155'} strokeWidth="1.5" />
        <text x="80" y="13" textAnchor="middle" fill="#FDE68A" fontSize="7.5" fontWeight="700">
          NEURON &amp; SYNAPSE GAP
        </text>
        {/* Axon 1 */}
        <line x1="12" y1="42" x2="68" y2="42" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="70" cy="42" r="7" fill="#0284C7" stroke="#7DD3FC" strokeWidth="1.5" />
        {/* Synapse Gap Chemical Dots */}
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={82 + i * 3}
            cy={37 + i * 5}
            r="2.4"
            fill="#F59E0B"
            className={playing ? 'animate-pulse' : ''}
          />
        ))}
        {/* Dendrite 2 */}
        <path d="M98 42 L112 34 M98 42 L112 42 M98 42 L112 50" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="112" y1="42" x2="148" y2="42" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />

        <text x="38" y="60" textAnchor="middle" fill="#7DD3FC" fontSize="7">
          Electrical
        </text>
        <text x="38" y="69" textAnchor="middle" fill="#94A3B8" fontSize="6.5">
          (Axon)
        </text>
        <text x="84" y="60" textAnchor="middle" fill="#FDE68A" fontSize="7" fontWeight="700">
          Chemical
        </text>
        <text x="84" y="69" textAnchor="middle" fill="#FDE68A" fontSize="6.5">
          (Synapse)
        </text>
        <text x="128" y="60" textAnchor="middle" fill="#86EFAC" fontSize="7">
          Next
        </text>
        <text x="128" y="69" textAnchor="middle" fill="#94A3B8" fontSize="6.5">
          (Dendrite)
        </text>
      </g>

      {/* Interactive Tappable Hotspots */}
      <Hotspot
        id="forebrain"
        cx={96}
        cy={50}
        label="Fore-brain"
        detail="Main thinking part: memory, sight, smell, hearing, and separate hunger centre."
        active={selectedHotspot === 'forebrain'}
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="cerebellum"
        cx={128}
        cy={106}
        label="Cerebellum (Hind-brain)"
        detail="Precision of voluntary actions, body posture, and balance (e.g., riding a bicycle)."
        active={selectedHotspot === 'cerebellum'}
        color="#22C55E"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="medulla"
        cx={100}
        cy={118}
        label="Medulla (Hind-brain)"
        detail="Controls involuntary actions like blood pressure, salivation, and vomiting."
        active={selectedHotspot === 'medulla'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="synapse_dot"
        cx={272}
        cy={180}
        label="Synapse Gap"
        detail="Electrical signal converts to chemical messengers here to jump to the next neuron."
        active={selectedHotspot === 'synapse_dot'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="reflex_dot"
        cx={325}
        cy={76}
        label="Spinal Cord Reflex Relay"
        detail="Connects sensory and motor neurons directly for instant protective pull-back."
        active={selectedHotspot === 'reflex_dot'}
        onSelect={onSelectHotspot}
      />
    </svg>
  );
}
