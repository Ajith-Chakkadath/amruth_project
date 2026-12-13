import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { homeAboutDataSchema } from "@/schemas/sections";

type HomeAboutContent = z.infer<typeof homeAboutDataSchema>;

export default function HomeAboutSection({
  content,
  anchorId,
}: {
  content: HomeAboutContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || "About Adam Clinic";
  const description =
    content.description?.trim() ||
    "At Adam Clinic, we provide trusted healthcare with experienced clinicians, modern facilities, and compassionate support for every patient.";
  const description2 =
    content.description2?.trim() ||
    "With a focus on precision and regulatory compliance, we serve as the bridge between global medical innovations and local healthcare excellence, ensuring every clinic, hospital, and laboratory has the tools they need to save lives.";
  const image = content.image?.trim() || "";
  const missionTitle = content.missionTitle?.trim() || "Our Mission";
  const missionText =
    content.missionText?.trim() ||
    "Elevating patient care through uncompromising supply chain integrity.";
  const visionTitle = content.visionTitle?.trim() || "Our Vision";
  const visionText =
    content.visionText?.trim() ||
    "To be the most trusted name in clinical procurement in the MENA region.";

  return (
    <section className="adam-clinic-about" id={anchorId ?? undefined}>
      <div className="adam-clinic-about__shell">
        <div className="adam-clinic-about__inner">
          <div className="adam-clinic-about__media">
            <div className="adam-clinic-about__frame">
              {image ? (
                <MarketingImage
                  className="adam-clinic-about__image"
                  src={image}
                  alt="Clinical laboratory glassware representing pharmaceutical excellence"
                  width={480}
                  height={620}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="adam-clinic-about__placeholder" aria-hidden="true">
                  <div className="adam-clinic-about__flask adam-clinic-about__flask--1" />
                  <div className="adam-clinic-about__flask adam-clinic-about__flask--2" />
                  <div className="adam-clinic-about__flask adam-clinic-about__flask--3" />
                  <div className="adam-clinic-about__flask adam-clinic-about__flask--4" />
                </div>
              )}
            </div>
          </div>

          <div className="adam-clinic-about__copy">
            <span className="adam-clinic-about__accent" aria-hidden="true" />
            <h2 className="adam-clinic-about__title">{title}</h2>
            <p className="adam-clinic-about__text">{description}</p>
            <p className="adam-clinic-about__text">{description2}</p>

            <div className="adam-clinic-about__cards">
              <article className="adam-clinic-about__card">
                <h3 className="adam-clinic-about__card-title">{missionTitle}</h3>
                <p className="adam-clinic-about__card-text">{missionText}</p>
              </article>
              <article className="adam-clinic-about__card">
                <h3 className="adam-clinic-about__card-title">{visionTitle}</h3>
                <p className="adam-clinic-about__card-text">{visionText}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

