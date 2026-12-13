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
  const title = content.title?.trim() || "TRUSTED BY PROPERTY PROFESSIONALS";
  const items =
    content.items?.length > 0
      ? content.items
      : [
          { icon: "hospitals", label: "Developers" },
          { icon: "clinics", label: "Property Owners" },
          { icon: "laboratories", label: "Investors" },
          { icon: "rehabCenters", label: "Family Offices" },
          { icon: "homeHealthcare", label: "Relocation Clients" },
        ];

  return (
    <section className="staynex-trusted" id={anchorId ?? undefined}>
      <div className="staynex-trusted__shell">
        <h2 className="staynex-trusted__title">{title}</h2>
        <ul className="staynex-trusted__grid">
          {items.map((item) => (
            <li key={`${item.icon}-${item.label}`} className="staynex-trusted__item">
              <span className="staynex-trusted__icon-wrap" aria-hidden="true">
                <HomeInstitutionIcon name={item.icon} className="staynex-trusted__icon" />
              </span>
              <span className="staynex-trusted__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
