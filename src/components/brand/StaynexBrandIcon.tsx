/** Staynex pill-mark logo for header and footer. */
export default function StaynexBrandIcon({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span className={className} aria-hidden="true">
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="2" y="5" width="8" height="22" rx="4" fill="currentColor" />
        <rect x="11" y="1" width="10" height="30" rx="5" fill="currentColor" />
        <rect x="22" y="5" width="8" height="22" rx="4" fill="currentColor" />
      </svg>
    </span>
  );
}
