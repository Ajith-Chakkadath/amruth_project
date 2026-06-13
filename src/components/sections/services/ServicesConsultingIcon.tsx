import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";

const ICONS = ["buy", "sell", "lease", "invest"] as const;

export type ServicesConsultingIconName = (typeof ICONS)[number] | string;

export default function ServicesConsultingIcon({
  name,
  className,
}: {
  name: ServicesConsultingIconName;
  className?: string;
}) {
  switch (name) {
    case "buy":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18.5 10.5 20 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "sell":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 7h10l-1.2 9.5a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8L7 7Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="11.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case "lease":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M13.5 11h5.5l-2 4.5h-3.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "invest":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M7 15l3.5-4 3 3.5L17 9l3 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return <AboutMissionIcon name={name} className={className} />;
  }
}
