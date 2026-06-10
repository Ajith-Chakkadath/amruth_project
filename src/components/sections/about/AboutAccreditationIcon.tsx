import AboutMissionIcon from "@/components/sections/about/AboutMissionIcon";
import { getAboutAccreditationGlyph } from "@/components/icons/about-accreditation-glyphs";

export default function AboutAccreditationIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const glyph = getAboutAccreditationGlyph(name);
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

  return <AboutMissionIcon name={name} className={className} />;
}
