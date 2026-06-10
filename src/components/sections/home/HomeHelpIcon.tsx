const ICONS = ["buy", "sell", "rent", "invest"] as const;

const STROKE = 1.35;

export type HomeHelpIconName = (typeof ICONS)[number];

export function isHomeHelpIconName(value: string): value is HomeHelpIconName {
  return (ICONS as readonly string[]).includes(value);
}

export default function HomeHelpIcon({
  name,
  className,
}: {
  name: HomeHelpIconName | string;
  className?: string;
}) {
  const icon = isHomeHelpIconName(name) ? name : "buy";
  const strokeProps = {
    stroke: "currentColor",
    strokeWidth: STROKE,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (icon) {
    case "buy":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5.25 11.25 12 6l6.75 5.25V18.5a1.25 1.25 0 0 1-1.25 1.25H6.5A1.25 1.25 0 0 1 5.25 18.5v-7.25Z"
            {...strokeProps}
          />
          <path d="M10.25 19.75v-3.5h3.5v3.5" {...strokeProps} />
        </svg>
      );
    case "sell":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M10.2 4.2H5.6a1.4 1.4 0 0 0-1.4 1.4v5.1a1.4 1.4 0 0 0 .41.99l7.35 7.35a1.65 1.65 0 0 0 2.33 0l5.56-5.56a1.65 1.65 0 0 0 0-2.33L11.74 5.05a1.4 1.4 0 0 0-.99-.41H10.2Z"
            {...strokeProps}
          />
          <circle cx="7.6" cy="7.6" r="0.9" {...strokeProps} />
        </svg>
      );
    case "rent":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="8.75" cy="11.25" r="3.75" {...strokeProps} />
          <path d="M12 11.25h6.75" {...strokeProps} />
          <path d="M17.25 11.25v2.75h-2.5" {...strokeProps} />
        </svg>
      );
    case "invest":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.75 17.25h14.5" {...strokeProps} />
          <path d="M6.25 15.25 10 10.75 12.75 13.25 17.25 7.75" {...strokeProps} />
          <path d="M14.75 7.75H18.25v3.5" {...strokeProps} />
        </svg>
      );
  }
}
