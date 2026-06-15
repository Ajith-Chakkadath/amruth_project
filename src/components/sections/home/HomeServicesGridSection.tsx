import type { z } from "zod";
import type { homeServicesGridDataSchema } from "@/schemas/sections";
import { theaHomeServicesDefaults } from "@/data/thea-home-sections";
import { serviceIllustrationAlt } from "@/lib/image-alt";

type HomeServicesGridContent = z.infer<typeof homeServicesGridDataSchema>;

const SERVICE_PLACEHOLDERS = [
  "/home/services/general-consultation.svg",
  "/home/services/diagnostics.svg",
  "/home/services/specialized-treatments.svg",
];

export default function HomeServicesGridSection({
  content,
  anchorId,
}: {
  content: HomeServicesGridContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || theaHomeServicesDefaults.eyebrow;
  const title = content.title?.trim() || theaHomeServicesDefaults.title;
  const items =
    content.items && content.items.length > 0 ? content.items : theaHomeServicesDefaults.items;

  return (
    <section className="adam-expertise" id={anchorId ?? undefined}>
      <div className="adam-expertise__shell">
        <header className="adam-expertise__header">
          <p className="adam-expertise__eyebrow">{eyebrow}</p>
          <h2 className="adam-expertise__title">{title}</h2>
        </header>

        <div className="adam-expertise__grid">
          {items.map((item, index) => {
            const image =
              item.image?.trim() ||
              SERVICE_PLACEHOLDERS[index % SERVICE_PLACEHOLDERS.length];
            const href = item.href?.trim() || "/services";
            const linkLabel = item.linkLabel?.trim() || "View Details";

            return (
              <article key={`${item.title}-${index}`} className="adam-expertise__card">
                <div className="adam-expertise__media">
                  <img
                    className="adam-expertise__image"
                    src={image}
                    alt={serviceIllustrationAlt(item.title)}
                    width={400}
                    height={240}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                <div className="adam-expertise__body">
                  <h3 className="adam-expertise__card-title">{item.title}</h3>
                  <p className="adam-expertise__card-text">{item.description}</p>
                  <a className="adam-expertise__link" href={href}>
                    {linkLabel} <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
