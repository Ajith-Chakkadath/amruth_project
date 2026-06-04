import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";
import { getAppointmentServiceGlyph } from "@/components/icons/appointment-service-reference-glyphs";

type AppointmentServiceIconProps = {
  name?: string;
  className?: string;
};

export default function AppointmentServiceIcon({ name, className }: AppointmentServiceIconProps) {
  const key = name?.trim() || "consultation";
  const glyph = getAppointmentServiceGlyph(key);

  if (glyph) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {glyph}
      </svg>
    );
  }

  return <ServicesCapabilityIcon name={key} className={className} />;
}
