import type { InteractiveLabProps } from '../../types/biology';
import { Hotspot } from './Hotspot';

export function ReproLab({
  activeStep,
  playing,
  whatIfState,
  contraceptiveMode,
  sex,
  selectedHotspot,
  onSelectHotspot
}: InteractiveLabProps) {
  const unfertilised = Boolean(whatIfState.unfertilised);
  const warmTestes = Boolean(whatIfState.warm_testes);
  const comparingMethod = Boolean(whatIfState.contraceptive_test) || activeStep === 4;

  const methods = [
    { id: 'condom', name: 'Condom', preg: true, std: true },
    { id: 'pills', name: 'Oral Pills', preg: true, std: false },
    { id: 'copper_t', name: 'Copper-T', preg: true, std: false },
    { id: 'surgery', name: 'Surgery', preg: true, std: false }
  ];
  const currentMethod = methods.find((m) => m.id === contraceptiveMode) ?? methods[0];

  return (
    <svg
      viewBox="0 0 360 250"
      className="h-full w-full select-none"
      onClick={() => onSelectHotspot(null)}
      aria-label="Interactive Human Reproductive System Diagram"
    >
      {/* Dynamic Anatomy View (Male OR Female) */}
      {sex === 'female' ? (
        <g transform="translate(8, 12)">
          <text x="8" y="12" fill="#F9A8D4" fontSize="8.8" fontWeight="800">
            FEMALE SYSTEM (OVIDUCT + UTERUS)
          </text>

          {/* Fallopian Tubes / Oviducts */}
          <path
            d="M44 64 C52 38 78 42 86 64"
            fill="none"
            stroke="#F472B6"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M158 64 C150 38 124 42 116 64"
            fill="none"
            stroke="#F472B6"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Label: SITE OF FERTILISATION */}
          <rect x="20" y="22" width="114" height="16" rx="5" fill="#064E3B" stroke="#22C55E" strokeWidth="1" />
          <text x="77" y="32.5" textAnchor="middle" fill="#86EFAC" fontSize="6.5" fontWeight="800">
            ★ SITE OF FERTILISATION
          </text>

          {/* Ovaries */}
          <ellipse cx="42" cy="80" rx="11" ry="8" fill="#EC4899" stroke="#FBCFE8" strokeWidth="1.4" />
          <ellipse cx="160" cy="80" rx="11" ry="8" fill="#EC4899" stroke="#FBCFE8" strokeWidth="1.4" />
          <text x="42" y="98" textAnchor="middle" fill="#FBCFE8" fontSize="6.8" fontWeight="700">
            Ovary
          </text>

          {/* Uterus (Inverted pear bag) */}
          <path
            d="M72 64 H130 C130 112 116 128 110 144 H92 C86 128 72 112 72 64 Z"
            fill={unfertilised ? '#7F1D1D' : '#831843'}
            stroke="#F9A8D4"
            strokeWidth="2"
          />
          {/* Thick Spongy Lining (or shedding for menstruation) */}
          <path
            d="M80 72 C80 104 90 120 96 138 M122 72 C122 104 112 120 106 138"
            stroke={unfertilised ? '#EF4444' : '#FB7185'}
            strokeWidth="4.5"
            strokeDasharray={unfertilised ? '4 4' : undefined}
            className={unfertilised ? 'animate-dash-flow' : ''}
          />
          {unfertilised ? (
            <text x="101" y="102" textAnchor="middle" fill="#FCA5A5" fontSize="7" fontWeight="800">
              SHEDDING (2–8d)
            </text>
          ) : (
            <text x="101" y="100" textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="800">
              Uterus
            </text>
          )}

          {/* Cervix & Vagina */}
          <rect x="92" y="144" width="18" height="14" rx="4" fill="#9D174D" />
          <rect x="90" y="158" width="22" height="44" rx="6" fill="#BE185D" opacity="0.85" />
          <text x="101" y="214" textAnchor="middle" fill="#FBCFE8" fontSize="7" fontWeight="700">
            Vagina
          </text>

          {/* Animated egg / shedding droplets */}
          {unfertilised && (
            <g className="animate-pulse">
              <circle cx="96" cy="176" r="3" fill="#EF4444" />
              <circle cx="106" cy="190" r="3.5" fill="#EF4444" />
            </g>
          )}
          {!unfertilised && (
            <circle cx={playing ? 66 : 56} cy="48" r="4" fill="#FDE047" />
          )}

          {/* Hotspots Female */}
          <Hotspot
            id="oviduct"
            cx={64}
            cy={46}
            label="Fallopian Tube (Oviduct)"
            detail="Exact site where sperm meets the egg (NOT the uterus!)."
            active={selectedHotspot === 'oviduct'}
            color="#22C55E"
            onSelect={onSelectHotspot}
          />
          <Hotspot
            id="uterus"
            cx={101}
            cy={112}
            label="Uterus (Thick Lining)"
            detail="Embryo implants here. Also where Copper-T sits (no STD protection)."
            active={selectedHotspot === 'uterus'}
            color="#F472B6"
            onSelect={onSelectHotspot}
          />
        </g>
      ) : (
        <g transform="translate(8, 12)">
          <text x="8" y="12" fill="#7DD3FC" fontSize="8.8" fontWeight="800">
            MALE SYSTEM (TESTES → URETHRA)
          </text>

          {/* Urinary Bladder (reference) */}
          <ellipse cx="102" cy="54" rx="22" ry="15" fill="#CA8A04" fillOpacity="0.4" stroke="#FDE047" strokeWidth="1.4" />
          <text x="102" y="57" textAnchor="middle" fill="#FEF08A" fontSize="6.5" fontWeight="700">
            Bladder
          </text>

          {/* Seminal Vesicle & Prostate Gland */}
          <circle cx="132" cy="68" r="7" fill="#A855F7" stroke="#E9D5FF" strokeWidth="1.2" />
          <circle cx="102" cy="76" r="8" fill="#6366F1" stroke="#C7D2FE" strokeWidth="1.2" />
          <text x="152" y="68" fill="#E9D5FF" fontSize="6" fontWeight="700">
            Fluid +
          </text>
          <text x="152" y="76" fill="#E9D5FF" fontSize="6" fontWeight="700">
            Nutrition
          </text>

          {/* Vas Deferens loop */}
          <path
            d="M72 152 C44 134 52 50 124 68 L102 76"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4.5"
            strokeDasharray={playing && !warmTestes ? '5 4' : undefined}
            className={playing && !warmTestes ? 'animate-dash-flow' : ''}
          />

          {/* Urethra inside Penis (common passage) */}
          <path d="M102 76 L102 154" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" />
          <text x="102" y="166" textAnchor="middle" fill="#FDE68A" fontSize="6.6" fontWeight="700">
            Urethra (urine + sperm)
          </text>

          {/* Scrotum & Testes — move UP & turn red when Warm 37°C! */}
          <g transform={`translate(0, ${warmTestes ? -48 : 0})`}>
            <ellipse
              cx="74"
              cy="168"
              rx="18"
              ry="20"
              fill={warmTestes ? '#7F1D1D' : '#1E293B'}
              stroke={warmTestes ? '#EF4444' : '#38BDF8'}
              strokeWidth="2"
            />
            <ellipse cx="74" cy="168" rx="9" ry="12" fill={warmTestes ? '#EF4444' : '#38BDF8'} />
            <text x="74" y="198" textAnchor="middle" fill={warmTestes ? '#FCA5A5' : '#BAE6FD'} fontSize="6.8" fontWeight="800">
              {warmTestes ? '37°C STALLED!' : 'Scrotum (Cooler)'}
            </text>
          </g>

          {/* Hotspots Male */}
          <Hotspot
            id="testes"
            cx={74}
            cy={warmTestes ? 120 : 168}
            label="Testes (in Scrotum)"
            detail="Make sperms & testosterone. Located outside abdomen for LOWER temperature."
            active={selectedHotspot === 'testes'}
            color={warmTestes ? '#EF4444' : '#38BDF8'}
            onSelect={onSelectHotspot}
          />
          <Hotspot
            id="prostate"
            cx={102}
            cy={76}
            label="Seminal Vesicles & Prostate"
            detail="Add fluid so sperms travel easily AND provide nutrition."
            active={selectedHotspot === 'prostate'}
            color="#A855F7"
            onSelect={onSelectHotspot}
          />
        </g>
      )}

      {/* RIGHT PANEL: Placenta Zoom OR Contraceptive STD Comparison Matrix */}
      {comparingMethod ? (
        <g transform="translate(194, 24)">
          <rect x="0" y="0" width="154" height="196" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.6" />
          <text x="77" y="18" textAnchor="middle" fill="#38BDF8" fontSize="8" fontWeight="800">
            CONTRACEPTIVE TEST
          </text>
          <text x="77" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            {currentMethod.name}
          </text>

          {/* Pregnancy Check */}
          <rect x="14" y="48" width="126" height="40" rx="8" fill="#064E3B" stroke="#22C55E" strokeWidth="1.5" />
          <text x="77" y="65" textAnchor="middle" fill="#BBF7D0" fontSize="7.5" fontWeight="700">
            Blocks Pregnancy?
          </text>
          <text x="77" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            {currentMethod.preg ? 'YES ✓' : 'NO ✗'}
          </text>

          {/* STD Check */}
          <rect
            x="14"
            y="98"
            width="126"
            height="44"
            rx="8"
            fill={currentMethod.std ? '#064E3B' : '#7F1D1D'}
            stroke={currentMethod.std ? '#22C55E' : '#EF4444'}
            strokeWidth="1.8"
          />
          <text x="77" y="116" textAnchor="middle" fill={currentMethod.std ? '#BBF7D0' : '#FCA5A5'} fontSize="7.5" fontWeight="700">
            Blocks STDs (HIV/Syphilis)?
          </text>
          <text x="77" y="133" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
            {currentMethod.std ? 'YES ✓ (Barrier!)' : 'NO ✗'}
          </text>

          <text x="77" y="162" textAnchor="middle" fill="#FDE68A" fontSize="6.8" fontWeight="700">
            Bacterial: Gonorrhoea, Syphilis
          </text>
          <text x="77" y="174" textAnchor="middle" fill="#FCA5A5" fontSize="6.8" fontWeight="700">
            Viral: Warts, HIV-AIDS
          </text>
          <text x="77" y="187" textAnchor="middle" fill="#94A3B8" fontSize="6.3">
            Only Condom blocks BOTH!
          </text>
        </g>
      ) : (
        <g transform="translate(194, 24)">
          <rect x="0" y="0" width="154" height="196" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <text x="77" y="18" textAnchor="middle" fill="#F472B6" fontSize="8" fontWeight="800">
            {unfertilised ? 'UNFERTILISED EGG PATH' : 'ZOOM: PLACENTA BRIDGE'}
          </text>

          {unfertilised ? (
            <g>
              <circle cx="77" cy="64" r="18" fill="#475569" stroke="#FCA5A5" strokeWidth="2" />
              <text x="77" y="62" textAnchor="middle" fill="#FFF" fontSize="7.2" fontWeight="800">
                Egg lives
              </text>
              <text x="77" y="72" textAnchor="middle" fill="#FDE68A" fontSize="7.2" fontWeight="800">
                ~1 day
              </text>
              <rect x="16" y="100" width="122" height="58" rx="8" fill="#7F1D1D" stroke="#EF4444" strokeWidth="1.3" />
              <text x="77" y="118" textAnchor="middle" fill="#FCA5A5" fontSize="7.8" fontWeight="800">
                MENSTRUATION
              </text>
              <text x="77" y="132" textAnchor="middle" fill="#FFF" fontSize="7.2">
                Spongy lining sheds as
              </text>
              <text x="77" y="144" textAnchor="middle" fill="#FFF" fontSize="7.2" fontWeight="700">
                blood &amp; mucus (2–8 days)
              </text>
            </g>
          ) : (
            <g>
              <rect x="14" y="34" width="126" height="32" rx="8" fill="#831843" stroke="#F472B6" strokeWidth="1.4" />
              <text x="77" y="53" textAnchor="middle" fill="#FBCFE8" fontSize="8" fontWeight="800">
                Mother&apos;s Blood Space
              </text>
              {/* Placenta Villi arrows */}
              <path d="M52 68 V116" stroke="#22C55E" strokeWidth="3.5" />
              <text x="52" y="96" textAnchor="middle" fill="#86EFAC" fontSize="6.6" fontWeight="800">
                Glucose + O₂ ↓
              </text>
              <path d="M108 116 V68" stroke="#EF4444" strokeWidth="3.5" />
              <text x="108" y="96" textAnchor="middle" fill="#FCA5A5" fontSize="6.6" fontWeight="800">
                ↑ WASTE
              </text>

              <rect x="14" y="118" width="126" height="36" rx="8" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1.4" />
              <text x="77" y="135" textAnchor="middle" fill="#E0F2FE" fontSize="8" fontWeight="800">
                Growing Embryo
              </text>
              <text x="77" y="146" textAnchor="middle" fill="#BAE6FD" fontSize="6.5">
                (~9 months inside uterus)
              </text>
              <text x="77" y="176" textAnchor="middle" fill="#FDE68A" fontSize="6.7" fontWeight="700">
                Trap: Removes WASTE (not &quot;water&quot;)!
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}
