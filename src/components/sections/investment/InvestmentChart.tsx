type ChartPoint = { label: string; value: number };

function buildLinePath(points: ChartPoint[], width: number, height: number, padding = 12) {
  if (!points.length) return "";
  const max = Math.max(...points.map((p) => p.value), 1);
  const min = Math.min(...points.map((p) => p.value), 0);
  const range = max - min || 1;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;

  const coords = points.map((point, index) => {
    const x = padding + (index / Math.max(points.length - 1, 1)) * innerW;
    const y = padding + innerH - ((point.value - min) / range) * innerH;
    return { x, y };
  });

  const line = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x},${c.y}`).join(" ");
  const area = `${line} L${coords[coords.length - 1].x},${height - padding} L${coords[0].x},${height - padding} Z`;
  return area;
}

export function InvestmentLineChart({
  points,
  className,
}: {
  points: ChartPoint[];
  className?: string;
}) {
  const width = 320;
  const height = 120;
  const areaPath = buildLinePath(points, width, height);
  const linePath = areaPath.split(" L")[0].replace(/^M/, "M");

  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <linearGradient id="staynex-invest-line-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(11, 28, 58, 0.12)" />
          <stop offset="100%" stopColor="rgba(11, 28, 58, 0)" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#staynex-invest-line-fill)" />
      <path
        d={linePath}
        fill="none"
        stroke="#0b1c3a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InvestmentBarChart({
  points,
  className,
}: {
  points: ChartPoint[];
  className?: string;
}) {
  const width = 320;
  const height = 120;
  const padding = 12;
  const max = Math.max(...points.map((p) => p.value), 1);
  const barGap = 16;
  const barWidth = (width - padding * 2 - barGap * (points.length - 1)) / points.length;

  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {points.map((point, index) => {
        const barHeight = ((point.value / max) * (height - padding * 2)) | 0;
        const x = padding + index * (barWidth + barGap);
        const y = height - padding - barHeight;
        return (
          <rect
            key={point.label}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            rx="4"
            fill="#d1d5db"
          />
        );
      })}
    </svg>
  );
}

export function ChartLabels({ points }: { points: ChartPoint[] }) {
  return (
    <div className="staynex-invest-insights__labels">
      {points.map((point) => (
        <span key={point.label}>{point.label}</span>
      ))}
    </div>
  );
}
