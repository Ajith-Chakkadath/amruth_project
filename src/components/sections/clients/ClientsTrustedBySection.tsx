import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { clientsTrustedByDataSchema } from "@/schemas/sections";
import { adamClinicClientsTrustedByDefaults } from "@/data/adam-clinic-clients-sections";

type Content = z.infer<typeof clientsTrustedByDataSchema>;

export default function ClientsTrustedBySection({ content }: { content: Content }) {
  const title = content.title?.trim() || adamClinicClientsTrustedByDefaults.title;
  const logos =
    content.logos?.length > 0 ? content.logos : adamClinicClientsTrustedByDefaults.logos;

  return (
    <section className="adam-clinic-clients-trusted" aria-labelledby="adam-clinic-clients-trusted-title">
      <div className="adam-clinic-clients-trusted__shell">
        <h2 id="adam-clinic-clients-trusted-title" className="adam-clinic-clients-trusted__title">
          {title}
        </h2>
        <div className="adam-clinic-clients-trusted__rule" aria-hidden="true" />
        <ul className="adam-clinic-clients-trusted__logos">
          {logos.map((logo, index) => {
            const src = logo.src?.trim();
            const alt = logo.alt?.trim() || `Partner logo ${index + 1}`;
            return (
              <li key={`${alt}-${index}`} className="adam-clinic-clients-trusted__logo-item">
                {src ? (
                  <MarketingImage
                    src={src}
                    alt={alt}
                    className="adam-clinic-clients-trusted__logo-image"
                    width={88}
                    height={88}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="adam-clinic-clients-trusted__logo-placeholder" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}





