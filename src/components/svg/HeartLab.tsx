import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function HeartLab({
  activeStep,
  playing,
  whatIfState,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const holeSeptum = Boolean(whatIfState.hole_septum);
  const noPlatelets = Boolean(whatIfState.no_platelets);
  const breakValves = Boolean(whatIfState.break_valves);

  const leftColor = holeSeptum ? '#9333EA' : '#EF4444';
  const rightColor = holeSeptum ? '#9333EA' : '#3B82F6';

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive 4-Chamber Human Heart and Double Circulation Diagram"
    >
      {/* Lungs Box (Top) */}
      <rect x="115" y="10" width="130" height="32" rx="12" fill="#1E293B" stroke="#F472B6" strokeWidth="1.6" />
      <text x="180" y="29" textAnchor="middle" fill="#F9A8D4" fontSize="9" fontWeight="800">
        LUNGS (O₂ In / CO₂ Out)
      </text>

      {/* Body Organs Box (Bottom) */}
      <rect
        x="105"
        y="198"
        width="150"
        height="32"
        rx="12"
        fill="#1E293B"
        stroke={noPlatelets || holeSeptum ? '#EF4444' : '#38BDF8'}
        strokeWidth="1.6"
      />
      <text x="180" y="213" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontWeight="800">
        BODY ORGANS &amp; TISSUES
      </text>
      <text x="180" y="224" textAnchor="middle" fill={holeSeptum ? '#D8B4FE' : noPlatelets ? '#FCA5A5' : '#86EFAC'} fontSize="7">
        {holeSeptum
          ? 'MIXED BLOOD → LOW ENERGY!'
          : noPlatelets
          ? 'BP DROP — LEAKING!'
          : 'BP: 120 / 80 mm Hg'}
      </text>

      {/* FIGURE-8 DOUBLE CIRCULATION VESSELS */}
      {/* Pulmonary Artery: Right Ventricle -> Lungs (Blue / Deoxygenated) */}
      <path
        d="M142 100 C94 82 88 26 115 26"
        fill="none"
        stroke={rightColor}
        strokeWidth="5"
        strokeDasharray={playing ? '7 5' : undefined}
        className={playing ? 'animate-dash-flow' : ''}
      />
      <text x="58" y="54" fill="#93C5FD" fontSize="7" fontWeight="700">
        Pulmonary
      </text>
      <text x="58" y="63" fill="#93C5FD" fontSize="7" fontWeight="700">
        Artery (CO₂)
      </text>

      {/* Pulmonary Vein: Lungs -> Left Atrium (Red / Oxygenated) */}
      <path
        d="M245 26 C272 26 266 82 218 100"
        fill="none"
        stroke={leftColor}
        strokeWidth="5"
        strokeDasharray={playing ? '7 5' : undefined}
        className={playing ? 'animate-dash-flow' : ''}
      />
      <text x="272" y="54" fill="#FCA5A5" fontSize="7" fontWeight="700">
        Pulmonary
      </text>
      <text x="272" y="63" fill="#FCA5A5" fontSize="7" fontWeight="700">
        Vein (O₂)
      </text>

      {/* Aorta: Left Ventricle -> Body (Red / Oxygenated) */}
      <path
        d="M214 148 C268 158 278 214 255 214"
        fill="none"
        stroke={leftColor}
        strokeWidth="5.5"
        strokeDasharray={playing ? '7 5' : undefined}
        className={playing ? 'animate-dash-flow' : ''}
      />
      <text x="274" y="176" fill="#FCA5A5" fontSize="7.2" fontWeight="700">
        Aorta
      </text>
      <text x="274" y="185" fill="#CBD5E1" fontSize="6.5">
        (Thick wall)
      </text>

      {/* Vena Cava: Body -> Right Atrium (Blue / Deoxygenated) */}
      <path
        d="M105 214 C82 214 92 158 146 148"
        fill="none"
        stroke={rightColor}
        strokeWidth="5.5"
        strokeDasharray={playing ? '7 5' : undefined}
        className={playing ? 'animate-dash-flow' : ''}
      />
      <text x="48" y="176" fill="#93C5FD" fontSize="7.2" fontWeight="700">
        Vena Cava
      </text>
      <text x="48" y="185" fill="#CBD5E1" fontSize="6.5">
        (To heart)
      </text>

      {/* Cut Vessel Leak when Platelets OFF */}
      {noPlatelets && (
        <g transform="translate(278, 198)" className="animate-pulse">
          <circle cx="0" cy="0" r="9" fill="#EF4444" />
          <path d="M0 9 L-5 24 M0 9 L4 26 M0 9 L12 20" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
          <text x="20" y="6" fill="#FCA5A5" fontSize="7.5" fontWeight="800">
            LEAK!
          </text>
        </g>
      )}

      {/* CENTER: 4-Chambered Human Heart */}
      <g className={playing ? 'animate-heartbeat' : ''}>
        <rect
          x="130"
          y="72"
          width="100"
          height="94"
          rx="20"
          fill="#0F172A"
          stroke={activeStep === 2 ? '#38BDF8' : '#64748B'}
          strokeWidth="2.5"
        />
        {/* Right Atrium (patient's right = viewer's left) */}
        <path d="M134 92 Q134 76 150 76 H178 V116 H134 Z" fill={rightColor} fillOpacity="0.55" />
        <text x="156" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800">
          RA
        </text>
        {/* Right Ventricle */}
        <path d="M134 120 H178 V162 H150 Q134 162 134 146 Z" fill={rightColor} fillOpacity="0.78" />
        <text x="156" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800">
          RV
        </text>

        {/* Left Atrium (viewer's right) */}
        <path d="M182 76 H210 Q226 76 226 92 V116 H182 Z" fill={leftColor} fillOpacity="0.55" />
        <text x="204" y="99" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800">
          LA
        </text>
        {/* Left Ventricle (thickest muscular wall) */}
        <path
          d="M182 120 H226 V146 Q226 162 210 162 H182 Z"
          fill={leftColor}
          fillOpacity="0.82"
          stroke="#FCA5A5"
          strokeWidth="2"
        />
        <text x="204" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800">
          LV
        </text>

        {/* Septum Dividing Wall (or HOLE punched!) */}
        {holeSeptum ? (
          <g>
            <line x1="180" y1="74" x2="180" y2="112" stroke="#E2E8F0" strokeWidth="4" />
            <line x1="180" y1="134" x2="180" y2="164" stroke="#E2E8F0" strokeWidth="4" />
            <circle cx="180" cy="123" r="10" fill="#9333EA" stroke="#FDE047" strokeWidth="2" className="animate-pulse" />
            <text x="180" y="125.5" textAnchor="middle" fill="#FFF" fontSize="5.8" fontWeight="800">
              MIX
            </text>
          </g>
        ) : (
          <line x1="180" y1="74" x2="180" y2="164" stroke="#E2E8F0" strokeWidth="4" />
        )}

        {/* Heart Valves */}
        <line
          x1="146"
          y1="118"
          x2="168"
          y2="118"
          stroke={breakValves ? '#EF4444' : '#FDE047'}
          strokeWidth={breakValves ? 2 : 3}
          strokeDasharray={breakValves ? '3 3' : undefined}
        />
        <line
          x1="192"
          y1="118"
          x2="214"
          y2="118"
          stroke={breakValves ? '#EF4444' : '#FDE047'}
          strokeWidth={breakValves ? 2 : 3}
          strokeDasharray={breakValves ? '3 3' : undefined}
        />

        {/* Backflow arrows when valves break */}
        {breakValves && (
          <g className="animate-bounce">
            <text x="156" y="114" textAnchor="middle" fill="#FDE047" fontSize="11" fontWeight="900">
              ↑
            </text>
            <text x="204" y="114" textAnchor="middle" fill="#FDE047" fontSize="11" fontWeight="900">
              ↑
            </text>
          </g>
        )}
      </g>

      {/* Left/Right Legend Pills */}
      <rect x="10" y="102" width="76" height="34" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="1" />
      <circle cx="20" cy="113" r="3.5" fill="#3B82F6" />
      <text x="28" y="116" fill="#CBD5E1" fontSize="6.8">CO₂-rich blood</text>
      <circle cx="20" cy="126" r="3.5" fill="#EF4444" />
      <text x="28" y="129" fill="#CBD5E1" fontSize="6.8">O₂-rich blood</text>

      {breakValves && (
        <rect x="268" y="102" width="84" height="30" rx="8" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.3" />
      )}
      {breakValves && (
        <text x="310" y="115" textAnchor="middle" fill="#FCA5A5" fontSize="7" fontWeight="800">
          VALVE FAIL:
        </text>
      )}
      {breakValves && (
        <text x="310" y="125" textAnchor="middle" fill="#FFF" fontSize="6.8" fontWeight="700">
          BACKFLOW ↑
        </text>
      )}

      {/* Hotspots */}
      <Hotspot
        id="septum"
        cx={180}
        cy={123}
        label="Septum Dividing Wall"
        detail="Prevents O₂-rich and CO₂-rich blood from mixing — vital for high energy in mammals & birds."
        active={selectedHotspot === 'septum'}
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="lv"
        cx={218}
        cy={148}
        label="Left Ventricle (Thickest Wall)"
        detail="Pumps oxygenated blood far out through the aorta to the whole body under high pressure."
        active={selectedHotspot === 'lv'}
        color="#EF4444"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="pulm_art"
        cx={96}
        cy={50}
        label="Pulmonary Artery (Trap!)"
        detail="Carries DEOXYGENATED blood from Right Ventricle to Lungs — exception to normal arteries."
        active={selectedHotspot === 'pulm_art'}
        color="#3B82F6"
        onSelect={onSelectHotspot}
      />
      <Hotspot
        id="valves_dot"
        cx={156}
        cy={118}
        label="Heart Valves"
        detail="Ensure one-way flow and stop blood flowing backward when ventricles squeeze."
        active={selectedHotspot === 'valves_dot'}
        color="#F59E0B"
        onSelect={onSelectHotspot}
      />
    </svg>
  );
}
