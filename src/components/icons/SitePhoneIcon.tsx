import { Phone } from "lucide-react";
import type { LucideProps } from "lucide-react";

/** Standard handset phone icon (Lucide) for site + admin pickers. */
export default function SitePhoneIcon({
  className,
  strokeWidth = 1.75,
  ...props
}: LucideProps) {
  return (
    <Phone
      className={className}
      aria-hidden={props["aria-hidden"] ?? true}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}
