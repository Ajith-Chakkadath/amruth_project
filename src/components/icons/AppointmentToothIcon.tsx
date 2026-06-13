import type { LucideProps } from "lucide-react";

/** Lucide-style tooth glyph (Lucide does not ship a Tooth icon). */
export default function AppointmentToothIcon({
  className,
  strokeWidth = 1.75,
  ...props
}: LucideProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={props["aria-hidden"] ?? true}
    >
      <path
        d="M12 4.75c2.2 0 4 1.55 4.15 3.8.12 1.75-.35 3.55-1.35 5.45-.65 1.15-1.25 2.15-2.25 2.15-1 0-1.6-1-2.25-2.15-1-1.9-1.47-3.7-1.35-5.45C9.25 6.3 10.8 4.75 12 4.75z"
        strokeWidth={strokeWidth}
      />
      <path d="M9.25 7.5h5.5" strokeWidth={1.5} />
      <path d="M9.75 9.5h4.5" strokeWidth={1.5} />
      <path d="M9.5 13.25v4c0 .85.55 1.5 1.25 1.5" strokeWidth={strokeWidth} />
      <path d="M14.5 13.25v4c0 .85-.55 1.5-1.25 1.5" strokeWidth={strokeWidth} />
    </svg>
  );
}
