/**
 * ScoreRing — animated SVG ring that fills to a percentage.
 * Props: value (0-100), size, strokeWidth, color
 */
export default function ScoreRing({
  value = 0,
  size = 80,
  strokeWidth = 6,
  color = "#6366f1",
  label,
}) {
  const r          = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset     = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size} className="-rotate-90">
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        {/* Fill */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1)" }}
        />
      </svg>
      {/* Value label — rotated back upright */}
      <div className="relative" style={{ marginTop: -(size / 2 + 12) }}>
        <span
          className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white"
          style={{ width: size, height: size, top: -(size / 2) }}
        >
          {value}
        </span>
      </div>
      {label && <span className="text-xs text-gray-500 mt-1">{label}</span>}
    </div>
  );
}
