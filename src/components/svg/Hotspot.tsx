interface HotspotProps {
  id: string;
  cx: number;
  cy: number;
  label: string;
  detail: string;
  active: boolean;
  color?: string;
  onSelect: (id: string | null, label?: string, detail?: string) => void;
}

export function Hotspot({
  id,
  cx,
  cy,
  label,
  detail,
  active,
  color = '#38BDF8',
  onSelect
}: HotspotProps) {
  return (
    <g
      onClick={(e) => {
        e.stopPropagation();
        onSelect(active ? null : id, label, detail);
      }}
      style={{ cursor: 'pointer' }}
      role="button"
      aria-label={`Inspect ${label}`}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(active ? null : id, label, detail);
        }
      }}
    >
      {/* Generous invisible hit area for thumbs */}
      <circle cx={cx} cy={cy} r={14} fill="transparent" />
      <circle
        cx={cx}
        cy={cy}
        r={active ? 9 : 7}
        fill={color}
        opacity={0.35}
        className="animate-pulse-ring"
      />
      <circle
        cx={cx}
        cy={cy}
        r={4.5}
        fill={active ? '#FFFFFF' : color}
        stroke={active ? color : '#0F172A'}
        strokeWidth={1.8}
      />
    </g>
  );
}
