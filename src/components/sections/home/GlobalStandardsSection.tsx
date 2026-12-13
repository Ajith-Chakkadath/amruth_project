import type { z } from "zod";
import type { globalStandardsDataSchema } from "@/schemas/sections";
import CapabilityIcon from "./CapabilityIcon";

type GlobalStandardsContent = z.infer<typeof globalStandardsDataSchema>;

export default function GlobalStandardsSection({ content }: { content: GlobalStandardsContent }) {
  const eyebrow =
    typeof content.eyebrow === "string" && content.eyebrow.trim() !== ""
      ? content.eyebrow
      : "CAPABILITIES";

  const pillars = content.pillars.slice(0, 3);

  return (
    <section className="adam-clinic-capabilities" aria-label="Capabilities">
      <div className="section-shell adam-clinic-capabilities__inner">
        <div className="adam-clinic-capabilities__header">
          <div className="adam-clinic-capabilities__header-left">
            <p className="adam-clinic-capabilities__label">{eyebrow}</p>
            <h2 className="adam-clinic-capabilities__title">{content.title}</h2>
          </div>
          <p className="adam-clinic-capabilities__description">{content.description}</p>
        </div>

        <div className="adam-clinic-capabilities__divider" aria-hidden="true" />

        <div className="adam-clinic-capabilities__grid">
          {pillars.map((pillar, i) => (
            <article
              key={`${pillar.title}-${i}`}
              className={`adam-clinic-capability-card${i === 1 ? " adam-clinic-capability-card--featured" : ""}`}
            >
              <span className="adam-clinic-capability-card__icon" aria-hidden="true">
                <CapabilityIcon
                  name={(pillar.icon as string) || "tokenize"}
                  className="adam-clinic-capability-card__icon-svg"
                />
              </span>
              <div className="adam-clinic-capability-card__body">
                <h3 className="adam-clinic-capability-card__title">{pillar.title}</h3>
                <p className="adam-clinic-capability-card__text">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
