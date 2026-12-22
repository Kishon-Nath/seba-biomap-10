import type { BiologicalSex, LabId } from '../../types/biology';

interface DoodleDiagramProps {
  labId: LabId;
  sex: BiologicalSex;
  hideLabels: boolean;
}

function Label({
  x,
  y,
  text,
  hidden,
  anchor = 'start'
}: {
  x: number;
  y: number;
  text: string;
  hidden: boolean;
  anchor?: 'start' | 'middle' | 'end';
}) {
  if (hidden) {
    const w = Math.max(36, text.length * 4.5);
    const rx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    return (
      <g>
        <rect
          x={rx}
          y={y - 9}
          width={w}
          height={12}
          rx={3}
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <text x={rx + w / 2} y={y} textAnchor="middle" fill="#B45309" fontSize="7" fontWeight="800">
          ?
        </text>
      </g>
    );
  }
  return (
    <text x={x} y={y} textAnchor={anchor} fill="#0F172A" fontSize="8.2" fontWeight="700">
      {text}
    </text>
  );
}

export function DoodleDiagram({ labId, sex, hideLabels }: DoodleDiagramProps) {
  switch (labId) {
    case 'brain':
      return (
        <svg viewBox="0 0 300 155" className="h-auto w-full" aria-label="SEBA Brain labeled diagram">
          <path d="M55 96 C48 48 80 24 128 28 C166 32 184 58 176 92 C170 112 150 118 134 122 L130 144 H114 L112 120 C84 122 60 114 55 96 Z" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          <path d="M68 74 C72 44 108 36 142 46 C158 52 162 72 152 84 C128 84 94 90 68 74 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.4" />
          <path d="M138 96 C152 94 162 102 158 112 C152 118 138 116 134 108 Z" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.4" />
          <rect x="116" y="96" width="14" height="32" rx="4" fill="#FDE68A" stroke="#B45309" strokeWidth="1.4" />
          <line x1="172" y1="54" x2="196" y2="42" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={44} text="Fore-brain" hidden={hideLabels} />
          <line x1="158" y1="106" x2="196" y2="96" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={98} text="Cerebellum" hidden={hideLabels} />
          <line x1="128" y1="118" x2="196" y2="124" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={126} text="Medulla" hidden={hideLabels} />
          <line x1="118" y1="138" x2="80" y2="140" stroke="#0F172A" strokeWidth="1" />
          <Label x={76} y={142} text="Spinal cord" hidden={hideLabels} anchor="end" />
          <line x1="102" y1="28" x2="68" y2="20" stroke="#0F172A" strokeWidth="1" />
          <Label x={64} y={22} text="Skull + fluid" hidden={hideLabels} anchor="end" />
        </svg>
      );

    case 'hormone':
      return (
        <svg viewBox="0 0 300 165" className="h-auto w-full" aria-label="SEBA Endocrine Glands labeled diagram">
          <ellipse cx="150" cy="28" rx="18" ry="20" fill="#F1F5F9" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M114 60 H186 L192 152 H108 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="150" cy="34" r="4.5" fill="#C084FC" stroke="#6B21A8" strokeWidth="1" />
          <ellipse cx="150" cy="54" rx="10" ry="5" fill="#FCD34D" stroke="#B45309" strokeWidth="1" />
          <polygon points="134,94 140,86 144,94" fill="#FB923C" stroke="#9A3412" strokeWidth="1" />
          <polygon points="156,94 160,86 166,94" fill="#FB923C" stroke="#9A3412" strokeWidth="1" />
          <ellipse cx="154" cy="108" rx="12" ry="4.5" fill="#86EFAC" stroke="#15803D" strokeWidth="1" />
          {sex === 'female' ? (
            <>
              <circle cx="136" cy="136" r="5" fill="#F472B6" stroke="#9D174D" strokeWidth="1" />
              <circle cx="164" cy="136" r="5" fill="#F472B6" stroke="#9D174D" strokeWidth="1" />
            </>
          ) : (
            <>
              <circle cx="144" cy="140" r="4.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1" />
              <circle cx="156" cy="140" r="4.5" fill="#38BDF8" stroke="#0369A1" strokeWidth="1" />
            </>
          )}
          <line x1="155" y1="34" x2="205" y2="26" stroke="#0F172A" strokeWidth="1" />
          <Label x={209} y={29} text="Pituitary" hidden={hideLabels} />
          <line x1="160" y1="54" x2="205" y2="56" stroke="#0F172A" strokeWidth="1" />
          <Label x={209} y={59} text="Thyroid" hidden={hideLabels} />
          <line x1="134" y1="90" x2="96" y2="86" stroke="#0F172A" strokeWidth="1" />
          <Label x={92} y={89} text="Adrenal" hidden={hideLabels} anchor="end" />
          <line x1="166" y1="108" x2="205" y2="108" stroke="#0F172A" strokeWidth="1" />
          <Label x={209} y={111} text="Pancreas" hidden={hideLabels} />
          <line x1="164" y1="138" x2="205" y2="140" stroke="#0F172A" strokeWidth="1" />
          <Label x={209} y={143} text={sex === 'female' ? 'Ovaries' : 'Testes'} hidden={hideLabels} />
        </svg>
      );

    case 'digestion':
      return (
        <svg viewBox="0 0 300 165" className="h-auto w-full" aria-label="SEBA Alimentary Canal labeled diagram">
          <ellipse cx="140" cy="20" rx="16" ry="7" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="140" y1="27" x2="140" y2="56" stroke="#0F172A" strokeWidth="6" />
          <path d="M108 62 C108 52 132 54 134 66 L122 76 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="1.4" />
          <path d="M140 56 C164 56 176 72 166 90 C158 102 136 98 134 84 Z" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <ellipse cx="156" cy="100" rx="14" ry="4" fill="#FDE047" stroke="#A16207" strokeWidth="1" />
          <path d="M116 138 V108 H178 V144 H148 V156" fill="none" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M128 116 H166 M166 124 H128 M128 132 H166" stroke="#F472B6" strokeWidth="4" strokeLinecap="round" />
          <line x1="156" y1="20" x2="196" y2="20" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={23} text="Mouth (Amylase)" hidden={hideLabels} />
          <line x1="108" y1="64" x2="82" y2="58" stroke="#0F172A" strokeWidth="1" />
          <Label x={78} y={61} text="Liver (Bile)" hidden={hideLabels} anchor="end" />
          <line x1="170" y1="76" x2="196" y2="74" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={77} text="Stomach (HCl)" hidden={hideLabels} />
          <line x1="170" y1="100" x2="196" y2="100" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={103} text="Pancreas" hidden={hideLabels} />
          <line x1="168" y1="126" x2="196" y2="128" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={131} text="Small intestine" hidden={hideLabels} />
          <line x1="114" y1="126" x2="82" y2="132" stroke="#0F172A" strokeWidth="1" />
          <Label x={78} y={135} text="Large intestine" hidden={hideLabels} anchor="end" />
        </svg>
      );

    case 'respiration':
      return (
        <svg viewBox="0 0 300 155" className="h-auto w-full" aria-label="SEBA Respiratory System labeled diagram">
          <rect x="142" y="20" width="16" height="44" rx="4" fill="#E0F2FE" stroke="#0F172A" strokeWidth="1.6" />
          {[28, 36, 44, 52].map((y) => (
            <line key={y} x1="141" y1={y} x2="159" y2={y} stroke="#0284C7" strokeWidth="2" />
          ))}
          <path d="M150 62 L120 82 M150 62 L180 82" stroke="#0F172A" strokeWidth="3" />
          <path d="M138 66 C106 68 96 92 102 118 C110 128 134 126 140 112 Z" fill="#FBCFE8" stroke="#BE185D" strokeWidth="1.6" />
          <path d="M162 66 C194 68 204 92 198 118 C190 128 166 126 160 112 Z" fill="#FBCFE8" stroke="#BE185D" strokeWidth="1.6" />
          <circle cx="118" cy="102" r="5" fill="#F472B6" />
          <circle cx="128" cy="108" r="5" fill="#F472B6" />
          <path d="M98 130 Q150 118 202 130" stroke="#B45309" strokeWidth="2.8" fill="none" />
          <line x1="158" y1="34" x2="196" y2="30" stroke="#0F172A" strokeWidth="1" />
          <Label x={200} y={33} text="Cartilage rings" hidden={hideLabels} />
          <line x1="196" y1="88" x2="218" y2="80" stroke="#0F172A" strokeWidth="1" />
          <Label x={222} y={83} text="Lung" hidden={hideLabels} />
          <line x1="114" y1="104" x2="80" y2="100" stroke="#0F172A" strokeWidth="1" />
          <Label x={76} y={103} text="Alveoli" hidden={hideLabels} anchor="end" />
          <line x1="176" y1="126" x2="200" y2="140" stroke="#0F172A" strokeWidth="1" />
          <Label x={204} y={143} text="Diaphragm" hidden={hideLabels} />
        </svg>
      );

    case 'heart':
      return (
        <svg viewBox="0 0 300 160" className="h-auto w-full" aria-label="SEBA Heart Double Circulation labeled diagram">
          <rect x="108" y="8" width="84" height="22" rx="8" fill="#FCE7F3" stroke="#BE185D" strokeWidth="1.5" />
          <Label x={150} y={22} text="Lungs" hidden={hideLabels} anchor="middle" />
          <rect x="114" y="54" width="72" height="58" rx="14" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <line x1="150" y1="54" x2="150" y2="112" stroke="#0F172A" strokeWidth="2.5" />
          <path d="M116 56 H148 V80 H116 Z" fill="#BFDBFE" />
          <path d="M116 82 H148 V110 H116 Z" fill="#93C5FD" />
          <path d="M152 56 H184 V80 H152 Z" fill="#FECACA" />
          <path d="M152 82 H184 V110 H152 Z" fill="#FCA5A5" />
          <rect x="104" y="130" width="92" height="22" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.5" />
          <Label x={150} y={144} text="Body Organs" hidden={hideLabels} anchor="middle" />
          <path d="M126 54 C96 48 96 18 108 18" fill="none" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M192 18 C204 18 204 48 174 54" fill="none" stroke="#DC2626" strokeWidth="2.5" />
          <Label x={92} y={40} text="Pulm. Artery" hidden={hideLabels} anchor="end" />
          <Label x={208} y={40} text="Pulm. Vein" hidden={hideLabels} />
          <Label x={108} y={74} text="RA" hidden={hideLabels} anchor="end" />
          <Label x={108} y={100} text="RV" hidden={hideLabels} anchor="end" />
          <Label x={192} y={74} text="LA" hidden={hideLabels} />
          <Label x={192} y={100} text="LV (thick)" hidden={hideLabels} />
        </svg>
      );

    case 'kidney':
      return (
        <svg viewBox="0 0 300 155" className="h-auto w-full" aria-label="SEBA Excretory System labeled diagram">
          <path d="M114 32 C98 30 98 62 114 64 C122 64 122 32 114 32 Z" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.8" />
          <path d="M170 32 C186 30 186 62 170 64 C162 64 162 32 170 32 Z" fill="#FCA5A5" stroke="#991B1B" strokeWidth="1.8" />
          <path d="M120 58 L134 108 M164 58 L150 108" stroke="#CA8A04" strokeWidth="2.5" />
          <ellipse cx="142" cy="116" rx="18" ry="12" fill="#FEF08A" stroke="#A16207" strokeWidth="1.8" />
          <line x1="142" y1="128" x2="142" y2="146" stroke="#A16207" strokeWidth="3" />
          <line x1="100" y1="46" x2="72" y2="42" stroke="#0F172A" strokeWidth="1" />
          <Label x={68} y={45} text="Kidney" hidden={hideLabels} anchor="end" />
          <line x1="184" y1="46" x2="210" y2="46" stroke="#0F172A" strokeWidth="1" />
          <Label x={214} y={49} text="Nephrons inside" hidden={hideLabels} />
          <line x1="160" y1="84" x2="206" y2="84" stroke="#0F172A" strokeWidth="1" />
          <Label x={210} y={87} text="Ureter" hidden={hideLabels} />
          <line x1="160" y1="116" x2="206" y2="116" stroke="#0F172A" strokeWidth="1" />
          <Label x={210} y={119} text="Urinary bladder" hidden={hideLabels} />
          <line x1="144" y1="140" x2="206" y2="140" stroke="#0F172A" strokeWidth="1" />
          <Label x={210} y={143} text="Urethra" hidden={hideLabels} />
        </svg>
      );

    case 'repro':
      return sex === 'female' ? (
        <svg viewBox="0 0 300 155" className="h-auto w-full" aria-label="SEBA Female Reproductive System labeled diagram">
          <path d="M98 48 C108 26 128 28 134 48 M202 48 C192 26 172 28 166 48" fill="none" stroke="#EC4899" strokeWidth="5" strokeLinecap="round" />
          <circle cx="96" cy="60" r="8" fill="#F472B6" stroke="#9D174D" strokeWidth="1.5" />
          <circle cx="204" cy="60" r="8" fill="#F472B6" stroke="#9D174D" strokeWidth="1.5" />
          <path d="M126 48 H174 C174 84 162 98 158 110 H142 C138 98 126 84 126 48 Z" fill="#FCE7F3" stroke="#9D174D" strokeWidth="1.8" />
          <rect x="142" y="110" width="16" height="32" rx="4" fill="#F9A8D4" stroke="#9D174D" strokeWidth="1.5" />
          <Label x={150} y={20} text="Fallopian tube (Fertilisation)" hidden={hideLabels} anchor="middle" />
          <Label x={80} y={63} text="Ovary" hidden={hideLabels} anchor="end" />
          <Label x={182} y={76} text="Uterus" hidden={hideLabels} />
          <Label x={164} y={114} text="Cervix" hidden={hideLabels} />
          <Label x={164} y={136} text="Vagina" hidden={hideLabels} />
        </svg>
      ) : (
        <svg viewBox="0 0 300 155" className="h-auto w-full" aria-label="SEBA Male Reproductive System labeled diagram">
          <ellipse cx="148" cy="36" rx="18" ry="12" fill="#FEF08A" stroke="#A16207" strokeWidth="1.5" />
          <path d="M118 112 C94 94 102 32 148 56" fill="none" stroke="#0284C7" strokeWidth="3.5" />
          <circle cx="148" cy="58" r="7" fill="#A855F7" />
          <line x1="148" y1="58" x2="148" y2="116" stroke="#CA8A04" strokeWidth="4" />
          <ellipse cx="122" cy="116" rx="10" ry="12" fill="#BAE6FD" stroke="#0369A1" strokeWidth="1.6" />
          <Label x={174} y={39} text="Bladder" hidden={hideLabels} />
          <Label x={162} y={62} text="Prostate / Fluid" hidden={hideLabels} />
          <Label x={94} y={72} text="Vas deferens" hidden={hideLabels} anchor="end" />
          <Label x={160} y={102} text="Urethra" hidden={hideLabels} />
          <Label x={122} y={142} text="Testes in scrotum" hidden={hideLabels} anchor="middle" />
        </svg>
      );

    case 'sexdet':
      return (
        <svg viewBox="0 0 300 150" className="h-auto w-full" aria-label="SEBA XX vs XY Sex Determination Cross">
          <rect x="28" y="12" width="90" height="32" rx="8" fill="#FCE7F3" stroke="#9D174D" strokeWidth="1.6" />
          <Label x={73} y={31} text="Mother (XX)" hidden={hideLabels} anchor="middle" />
          <rect x="182" y="12" width="90" height="32" rx="8" fill="#E0F2FE" stroke="#0369A1" strokeWidth="1.6" />
          <Label x={227} y={31} text="Father (XY)" hidden={hideLabels} anchor="middle" />
          <line x1="73" y1="44" x2="112" y2="74" stroke="#0F172A" strokeWidth="1.4" />
          <line x1="73" y1="44" x2="192" y2="74" stroke="#0F172A" strokeWidth="1.4" />
          <line x1="227" y1="44" x2="112" y2="74" stroke="#0F172A" strokeWidth="1.4" />
          <line x1="227" y1="44" x2="192" y2="74" stroke="#0F172A" strokeWidth="1.4" />
          <rect x="64" y="76" width="84" height="38" rx="8" fill="#FCE7F3" stroke="#EC4899" strokeWidth="1.8" />
          <Label x={106} y={93} text="XX → Girl" hidden={hideLabels} anchor="middle" />
          <Label x={106} y={106} text="(50%)" hidden={hideLabels} anchor="middle" />
          <rect x="156" y="76" width="84" height="38" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
          <Label x={198} y={93} text="XY → Boy" hidden={hideLabels} anchor="middle" />
          <Label x={198} y={106} text="(50%)" hidden={hideLabels} anchor="middle" />
          <Label x={150} y={136} text="Father's sperm decides (never mother)" hidden={hideLabels} anchor="middle" />
        </svg>
      );
  }
}
