export interface ConfidenceRingProps {
  confidencePct: number;
  sourceLabel: string;
}

export function ConfidenceRing({
  confidencePct,
  sourceLabel,
}: ConfidenceRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(confidencePct)));
  const size = 112;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center shrink-0">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${clamped}% Confidence (${sourceLabel})`}
        className="-rotate-90 drop-shadow-[0_0_12px_rgba(73,183,122,0.35)]"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(248, 241, 255, 0.14)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#49B77A"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold tabular-nums text-[#F8F1FF] leading-none">
          {clamped}%
        </span>
        <span className="mt-1 text-[10px] font-bold text-[#D7C4EB] leading-tight">
          Confidence
        </span>
        <span className="text-[8.5px] font-semibold text-[#B89FD4] leading-tight">
          (Illustrative)
        </span>
      </div>
    </div>
  );
}
