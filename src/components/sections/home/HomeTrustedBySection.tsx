import type { z } from "zod";
import type { homeTrustedByDataSchema } from "@/schemas/sections";
import HomeInstitutionIcon from "./HomeInstitutionIcon";

type HomeTrustedByContent = z.infer<typeof homeTrustedByDataSchema>;

export default function HomeTrustedBySection({
  content,
  anchorId,
}: {
  content: HomeTrustedByContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || "TRUSTED BY LEADING INSTITUTIONS";
  const items =
    content.items?.length > 0
      ? content.items
      : [
          { icon: "hospitals", label: "Hospitals" },
          { icon: "clinics", label: "Clinics" },
          { icon: "laboratories", label: "Laboratories" },
          { icon: "rehabCenters", label: "Rehab Centers" },
          { icon: "homeHealthcare", label: "Home Healthcare" },
        ];

  return (
    <section className="adam-clinic-trusted" id={anchorId ?? undefined}>
      <div className="adam-clinic-trusted__shell">
        <h2 className="adam-clinic-trusted__title">{title}</h2>
        <ul className="adam-clinic-trusted__grid">
          {items.map((item) => (
            <li key={`${item.icon}-${item.label}`} className="adam-clinic-trusted__item">
              <span className="adam-clinic-trusted__icon-wrap" aria-hidden="true">
                <HomeInstitutionIcon name={item.icon} className="adam-clinic-trusted__icon" />
              </span>
              <span className="adam-clinic-trusted__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


