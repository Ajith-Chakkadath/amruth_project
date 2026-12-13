import type { z } from "zod";
import type { aboutRegulatoryDataSchema } from "@/schemas/sections";
import { theaAboutRegulatoryDefaults } from "@/data/staynex-about-sections";
import AboutAccreditationIcon from "./AboutAccreditationIcon";

type AboutRegulatoryContent = z.infer<typeof aboutRegulatoryDataSchema>;

export default function AboutRegulatorySection({ content }: { content: AboutRegulatoryContent }) {
  const title = content.title?.trim() || theaAboutRegulatoryDefaults.title;
  const accreditations =
    content.accreditations && content.accreditations.length > 0
      ? content.accreditations
      : theaAboutRegulatoryDefaults.accreditations;

  return (
    <section className="staynex-about-accreditations" aria-labelledby="staynex-about-accreditations-title">
      <div className="staynex-about-accreditations__shell">
        <div className="staynex-about-accreditations__panel">
          <h2 id="staynex-about-accreditations-title" className="staynex-about-accreditations__title">
            {title}
          </h2>
          <ul className="staynex-about-accreditations__grid">
            {accreditations.map((item, index) => (
              <li key={`${item.label}-${index}`} className="staynex-about-accreditations__item">
                <span className="staynex-about-accreditations__icon-wrap" aria-hidden="true">
                  <AboutAccreditationIcon
                    name={item.icon}
                    className="staynex-about-accreditations__icon"
                  />
                </span>
                <p className="staynex-about-accreditations__label">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
