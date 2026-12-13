import type { z } from "zod";
import ProjectsIntegrityIcon from "@/components/icons/ProjectsIntegrityIcon";
import type { projectsIntegrityDataSchema } from "@/schemas/sections";

type ProjectsIntegrityContent = z.infer<typeof projectsIntegrityDataSchema>;

const DEFAULT_HEADING = "Institutional Integrity by Design";

const DEFAULT_DESCRIPTION =
  "Adam Clinic combines clinical expertise, modern facilities, and transparent communication to support every patient.";

const DEFAULT_ITEMS = [
  {
    icon: "verified",
    title: "Licensed and compliant",
    description:
      "Operating under strict UAE regulatory frameworks and governance standards.",
  },
  {
    icon: "location",
    title: "Strategic UAE location",
    description:
      "Headquartered in the RAK Economic Zone, a global hub for digital asset innovation.",
  },
  {
    icon: "compass",
    title: "Focused expertise",
    description:
      "Deep specialization in evidence-based care and modern clinical services.",
  },
  {
    icon: "eye",
    title: "Transparent operations",
    description:
      "Real-time reporting and absolute clarity in all asset management protocols.",
  },
];

export default function ProjectsIntegritySection({
  content,
}: {
  content?: ProjectsIntegrityContent;
}) {
  const heading = content?.heading?.trim() || DEFAULT_HEADING;
  const description = content?.description?.trim() || DEFAULT_DESCRIPTION;
  const items =
    content?.items && content.items.length > 0 ? content.items : DEFAULT_ITEMS;

  return (
    <section className="adam-clinic-projects-integrity" aria-labelledby="projects-integrity-heading">
      <div className="section-shell adam-clinic-projects-integrity__shell">
        <div className="adam-clinic-projects-integrity__intro">
          <h2 id="projects-integrity-heading" className="adam-clinic-projects-integrity__heading">
            {heading}
          </h2>
          <p className="adam-clinic-projects-integrity__lede">{description}</p>
        </div>

        <ul className="adam-clinic-projects-integrity__list">
          {items.map((item) => (
            <li key={item.title} className="adam-clinic-projects-integrity__item">
              <span className="adam-clinic-projects-integrity__icon" aria-hidden="true">
                <ProjectsIntegrityIcon name={item.icon || "verified"} />
              </span>
              <div className="adam-clinic-projects-integrity__content">
                <h3 className="adam-clinic-projects-integrity__item-title">{item.title}</h3>
                <p className="adam-clinic-projects-integrity__item-text">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


