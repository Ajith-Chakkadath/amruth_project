/** Six-arm asterisk (Star of Life style) for emergency UI. */
export default function EmergencyAsteriskIcon({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <g transform="translate(12 12)">
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(0)" />
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(60)" />
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(120)" />
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(180)" />
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(240)" />
        <rect x="-1.15" y="-8.75" width="2.3" height="8.75" rx="1.15" transform="rotate(300)" />
      </g>
    </svg>
  );
}
