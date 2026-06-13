import type { StaynexContactIconKey } from "@/data/staynex-contact-icon-options";
import { normalizeStaynexContactIcon } from "@/data/staynex-contact-icon-options";

type Props = {
  name: string;
  className?: string;
  size?: number;
};

export default function StaynexContactIcon({ name, className, size = 22 }: Props) {
  const icon = normalizeStaynexContactIcon(name);

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
    >
      {icon === "phone" ? (
        <path
          d="M7.25 4.5h2.35l1.15 3.85-1.55 1.15a9.5 9.5 0 0 0 4.35 4.35l1.15-1.55 3.85 1.15v2.35a1.75 1.75 0 0 1-1.75 1.75A13.25 13.25 0 0 1 5.5 6.25 1.75 1.75 0 0 1 7.25 4.5z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      ) : null}
      {icon === "mail" ? (
        <>
          <rect x="3.5" y="6.5" width="17" height="11" rx="2" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M3.5 8.5 12 14l8.5-5.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {icon === "clock" ? (
        <>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M12 7.5v4.5l3 2"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {icon === "location" ? (
        <>
          <path
            d="M12 20.25s5.75-4.05 5.75-8.75a5.75 5.75 0 1 0-11.5 0c0 4.7 5.75 8.75 5.75 8.75z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11.5" r="2" stroke="currentColor" strokeWidth="1.65" />
        </>
      ) : null}
    </svg>
  );
}

export type { StaynexContactIconKey };
