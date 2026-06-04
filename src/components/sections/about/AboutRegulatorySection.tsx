import type { z } from "zod";
import type { aboutRegulatoryDataSchema } from "@/schemas/sections";
import { theaAboutRegulatoryDefaults } from "@/data/thea-about-sections";
import AboutAccreditationIcon from "./AboutAccreditationIcon";

type AboutRegulatoryContent = z.infer<typeof aboutRegulatoryDataSchema>;

export default function AboutRegulatorySection({ content }: { content: AboutRegulatoryContent }) {
  const title = content.title?.trim() || theaAboutRegulatoryDefaults.title;
  const accreditations =
    content.accreditations && content.accreditations.length > 0
      ? content.accreditations
      : theaAboutRegulatoryDefaults.accreditations;

  return (
    <section className="adam-about-accreditations" aria-labelledby="adam-about-accreditations-title">
      <div className="adam-about-accreditations__shell">
        <div className="adam-about-accreditations__panel">
          <h2 id="adam-about-accreditations-title" className="adam-about-accreditations__title">
            {title}
          </h2>
          <ul className="adam-about-accreditations__grid">
            {accreditations.map((item, index) => (
              <li key={`${item.label}-${index}`} className="adam-about-accreditations__item">
                <span className="adam-about-accreditations__icon-wrap" aria-hidden="true">
                  <AboutAccreditationIcon
                    name={item.icon}
                    className="adam-about-accreditations__icon"
                  />
                </span>
                <p className="adam-about-accreditations__label">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
