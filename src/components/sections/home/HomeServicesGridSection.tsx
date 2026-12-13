import type { z } from "zod";
import type { homeServicesGridDataSchema } from "@/schemas/sections";
import { adamClinicHomeServicesDefaults } from "@/data/adam-clinic-home-sections";
import { serviceIllustrationAlt } from "@/lib/image-alt";

type HomeServicesGridContent = z.infer<typeof homeServicesGridDataSchema>;

const SERVICE_PLACEHOLDERS = [
  "/home/services/general-consultation.svg",
  "/home/services/diagnostics.svg",
  "/home/services/specialized-treatments.svg",
];

const SERVICE_IMAGE_ALIASES: Record<string, string> = {
  "/home/General-Consultation.jpg": "/home/General Consultation.png",
  "/home/services/general-consultation.svg": "/home/General Consultation.png",
  "/home/services/diagnostics.svg": "/home/diagonostics.jpg",
  "/home/services/specialized-treatments.svg": "/home/treatments.jpg",
};

const REFERENCE_SERVICE_IMAGES = [
  "/home/General Consultation.png",
  "/home/diagonostics.jpg",
  "/home/treatments.jpg",
];

export default function HomeServicesGridSection({
  content,
  anchorId,
}: {
  content: HomeServicesGridContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || adamClinicHomeServicesDefaults.eyebrow;
  const title = content.title?.trim() || adamClinicHomeServicesDefaults.title;
  const items =
    content.items && content.items.length > 0 ? content.items : adamClinicHomeServicesDefaults.items;

  return (
    <section className="adam-expertise" id={anchorId ?? undefined}>
      <div className="adam-expertise__shell">
        <header className="adam-expertise__header">
          <p className="adam-expertise__eyebrow">{eyebrow}</p>
          <h2 className="adam-expertise__title">{title}</h2>
        </header>

        <div className="adam-expertise__grid">
          {items.map((item, index) => {
            const requestedImage = item.image?.trim() || "";
            const image =
              REFERENCE_SERVICE_IMAGES[index] ||
              SERVICE_IMAGE_ALIASES[requestedImage] ||
              requestedImage ||
              SERVICE_PLACEHOLDERS[index % SERVICE_PLACEHOLDERS.length];
            const href = item.href?.trim() || "/services";
            const linkLabel = item.linkLabel?.trim() || "View Details";

            return (
              <article key={`${item.title}-${index}`} className="adam-expertise__card">
                <div className="adam-expertise__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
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



