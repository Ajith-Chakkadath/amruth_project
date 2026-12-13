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
    <section className="staynex-capabilities" aria-label="Capabilities">
      <div className="section-shell staynex-capabilities__inner">
        <div className="staynex-capabilities__header">
          <div className="staynex-capabilities__header-left">
            <p className="staynex-capabilities__label">{eyebrow}</p>
            <h2 className="staynex-capabilities__title">{content.title}</h2>
          </div>
          <p className="staynex-capabilities__description">{content.description}</p>
        </div>

        <div className="staynex-capabilities__divider" aria-hidden="true" />

        <div className="staynex-capabilities__grid">
          {pillars.map((pillar, i) => (
            <article
              key={`${pillar.title}-${i}`}
              className={`staynex-capability-card${i === 1 ? " staynex-capability-card--featured" : ""}`}
            >
              <span className="staynex-capability-card__icon" aria-hidden="true">
                <CapabilityIcon
                  name={(pillar.icon as string) || "tokenize"}
                  className="staynex-capability-card__icon-svg"
                />
              </span>
              <div className="staynex-capability-card__body">
                <h3 className="staynex-capability-card__title">{pillar.title}</h3>
                <p className="staynex-capability-card__text">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
