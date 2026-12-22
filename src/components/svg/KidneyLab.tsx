import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function KidneyLab({
  activeStep,
  playing,
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const noReabsorb = Boolean(whatIfState.no_reabsorption);
  const dehydrated = Boolean(whatIfState.dehydrated);
  const dialysisMode = Boolean(whatIfState.dialysis_mode) || activeStep === 3;

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Human Excretory System, Nephron and Dialysis Diagram"
    >
      {/* LEFT SIDE: Excretory System */}
      <text x="14" y="18" fill="#94A3B8" fontSize="8.5" fontWeight="700">
        EXCRETORY SYSTEM
      </text>

      {/* Backbone line */}
      <line x1="76" y1="28" x2="76" y2="178" stroke="#334155" strokeWidth="6" strokeDasharray="3 4" />

      {/* Pair of Kidneys */}
      <path
        d="M52 58 C34 56 32 94 52 96 C62 96 64 82 60 76 C64 70 62 58 52 58 Z"
        fill={dialysisMode ? '#64748B' : '#B91C1C'}
        stroke={dialysisMode ? '#EF4444' : '#FCA5A5'}
        strokeWidth="1.6"
      />
      <path
        d="M100 58 C118 56 120 94 100 96 C90 96 88 82 92 76 C88 70 90 58 100 58 Z"
        fill={dialysisMode ? '#64748B' : '#B91C1C'}
        stroke={dialysisMode ? '#EF4444' : '#FCA5A5'}
        strokeWidth="1.6"
      />
      {dialysisMode && (
        <text x="76" y="79" textAnchor="middle" fill="#FCA5A5" fontSize="8" fontWeight="800">
          FAILED
        </text>
      )}

      {/* Ureters */}
      <path d="M58 84 L68 164 M94 84 L84 164" stroke="#FDE047" strokeWidth="3" fill="none" />

      {/* Urinary Bladder */}
      <path
        d="M58 164 C58 192 94 192 94 164 C84 156 68 156 58 164 Z"
        fill={dehydrated ? '#CA8A04' : '#FACC15'}
        fillOpacity={dehydrated ? 0.85 : 0.45}
        stroke="#FDE047"
        strokeWidth="1.6"
      />
      <text x="76" y="177" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="800">
        {dehydrated ? 'LOW!' : 'Bladder'}
      </text>

      {/* Urethra */}
      <line x1="76" y1="186" x2="76" y2="212" stroke="#FDE047" strokeWidth="4" strokeLinecap="round" />
      <text x="76" y="224" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontWeight="700">
        Urethra
      </text>

      {/* Divider */}
      <line x1="138" y1="22" x2="138" y2="230" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* RIGHT SIDE: Nephron OR Artificial Kidney (Dialysis) */}
      {dialysisMode ? (
        <g transform="translate(148, 22)">
          <rect x="0" y="0" width="200" height="206" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
          <text x="100" y="18" textAnchor="middle" fill="#38BDF8" fontSize="9" fontWeight="800">
            ARTIFICIAL KIDNEY (DIALYSIS)
          </text>

          {/* Dialysing Fluid Tank */}
          <rect x="18" y="34" width="164" height="106" rx="10" fill="#0C4A6E" fillOpacity="0.65" stroke="#38BDF8" strokeWidth="1.4" />
          <text x="100" y="48" textAnchor="middle" fill="#BAE6FD" fontSize="7" fontWeight="700">
            Dialysing Fluid (NO Nitrogenous Waste!)
          </text>

          {/* Semi-permeable Blood Tube loops */}
          <path
            d="M12 72 H148 C164 72 164 90 148 90 H52 C36 90 36 110 52 110 H188"
            fill="none"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M12 72 H148 C164 72 164 90 148 90 H52 C36 90 36 110 52 110 H188"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="2"
            strokeDasharray={playing ? '6 5' : undefined}
            className={playing ? 'animate-dash-flow' : ''}
          />

          {/* Urea diffusing OUT into fluid */}
          {[74, 102, 128].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy={126} r="3.5" fill="#EF4444" className="animate-pulse" />
              <text x={x} y="103" textAnchor="middle" fill="#FDE047" fontSize="8" fontWeight="900">
                ↓
              </text>
            </g>
          ))}

          <text x="100" y="156" textAnchor="middle" fill="#86EFAC" fontSize="7.8" fontWeight="700">
            Clean blood returns to patient ✓
          </text>
          <rect x="16" y="166" width="168" height="28" rx="7" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.2" />
          <text x="100" y="179" textAnchor="middle" fill="#FCA5A5" fontSize="7.5" fontWeight="800">
            SEBA KEY NOTE:
          </text>
          <text x="100" y="189" textAnchor="middle" fill="#FFFFFF" fontSize="7">
            NO reabsorption happens in dialysis!
          </text>
        </g>
      ) : (
        <g transform="translate(148, 22)">
          <rect x="0" y="0" width="200" height="206" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <text x="100" y="16" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontWeight="800">
            ZOOM: NEPHRON FILTER UNIT
          </text>

          {/* Bowman's Capsule Cup */}
          <path
            d="M28 42 C12 42 12 88 28 88 L42 88 L42 74 L30 74 C22 74 22 56 30 56 L42 56 L42 42 Z"
            fill="#FACC15"
            fillOpacity="0.35"
            stroke="#FDE047"
            strokeWidth="2"
          />
          {/* Glomerulus capillary knot */}
          <circle cx="38" cy="65" r="10" fill="#EF4444" opacity="0.85" />
          <text x="38" y="34" textAnchor="middle" fill="#FDE68A" fontSize="6.5" fontWeight="700">
            Bowman&apos;s Cup
          </text>

          {/* Coiled Nephron Tubule */}
          <path
            d="M42 82 H76 C94 82 94 108 76 108 H66 C48 108 48 134 66 134 H126 C144 134 144 102 126 102 H112"
            fill="none"
            stroke="#FACC15"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Collecting Duct */}
          <path d="M154 62 V180" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" opacity="0.65" />
          <line x1="126" y1="102" x2="154" y2="102" stroke="#FACC15" strokeWidth="6" />
          <text x="154" y="194" textAnchor="middle" fill="#FDE68A" fontSize="6.5" fontWeight="700">
            Urine Duct
          </text>

          {/* Blood Capillary Wrap for Selective Reabsorption */}
          <path
            d="M48 150 H134"
            stroke={noReabsorb ? '#475569' : '#22C55E'}
            strokeWidth="4"
            strokeDasharray={noReabsorb ? '4 4' : undefined}
          />
          <text x="90" y="164" textAnchor="middle" fill={noReabsorb ? '#FCA5A5' : '#86EFAC'} fontSize="6.6" fontWeight="700">
            {noReabsorb
              ? 'REABSORPTION OFF! Lost ↓'
              : dehydrated
              ? 'Extra BLUE Water Saved ↑'
              : 'Useful glucose & water → Blood'}
          </text>

          {/* Color-coded moving dots: Red=Urea, Green=Glucose, Blue=Water */}
          {/* Urea (always goes to Urine Duct) */}
          <circle cx="154" cy={playing ? 142 : 126} r="3.5" fill="#EF4444" />
          {/* Glucose: green returns to blood, unless noReabsorb */}
          <circle
            cx={noReabsorb ? 154 : 84}
            cy={noReabsorb ? 158 : 148}
            r="3.5"
            fill="#22C55E"
          />
          {/* Water: blue returns to blood when dehydrated or normal */}
          <circle
            cx={noReabsorb ? 154 : 112}
            cy={noReabsorb ? 172 : 148}
            r="3.5"
            fill="#38BDF8"
          />
          {dehydrated && <circle cx="98" cy="148" r="3.5" fill="#38BDF8" />}

          {/* Legend */}
          <g transform="translate(8, 174)">
            <circle cx="6" cy="6" r="3" fill="#EF4444" />
            <text x="13" y="8.5" fill="#CBD5E1" fontSize="6.5">Urea</text>
            <circle cx="44" cy="6" r="3" fill="#22C55E" />
            <text x="51" y="8.5" fill="#CBD5E1" fontSize="6.5">Glucose</text>
            <circle cx="94" cy="6" r="3" fill="#38BDF8" />
            <text x="101" y="8.5" fill="#CBD5E1" fontSize="6.5">Water</text>
          </g>
        </g>
      )}

      {/* Hotspots */}
      <Hotspot
        id="kidney_organ"
        cx={50}
        cy={74}
        label="Kidney"
        detail="Contains millions of nephron filtration units removing urea & uric acid from blood."
        active={selectedHotspot === 'kidney_organ'}
        color="#EF4444"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="bladder"
        cx={76}
        cy={170}
        label="Urinary Bladder"
        detail="Muscular bag under nervous control that stores urine until released through urethra."
        active={selectedHotspot === 'bladder'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
      {!dialysisMode && (
        <Hotspot
          id="bowman"
          cx={186}
          cy={86}
          label="Glomerulus & Bowman's Capsule"
          detail="Step 1: Initial filtration squeezes urea, glucose, amino acids, salts & water into tube."
          active={selectedHotspot === 'bowman'}
          onSelect={onSelectHotspot}
        />
      )}
      {!dialysisMode && (
        <Hotspot
          id="tubule"
          cx={236}
          cy={156}
          label="Tubular Selective Reabsorption"
          detail="Step 2: Useful glucose, amino acids, salts & needed water return back to blood."
          active={selectedHotspot === 'tubule'}
          color="#22C55E"
          onSelect={onSelectHotspot}
        />
      )}
    </svg>
  );
}
