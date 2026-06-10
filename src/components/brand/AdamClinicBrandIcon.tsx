/** Medical bag icon — shared by site header and footer. */
export default function AdamClinicBrandIcon({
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
        <rect width="32" height="32" rx="8" fill="#1F89E5" />
        <path
          d="M12.5 13.25V11.75a3.75 3.75 0 0 1 7 0v1.5"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <rect
          x="10.25"
          y="14"
          width="11.5"
          height="10.25"
          rx="2"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M16 16.25v3.75M14.125 18.125h3.75"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
