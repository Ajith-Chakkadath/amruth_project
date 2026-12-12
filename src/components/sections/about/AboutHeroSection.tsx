import type { z } from "zod";
import type { aboutHeroDataSchema } from "@/schemas/sections";
import CmsImage from "@/components/marketing/CmsImage";

type AboutHeroContent = z.infer<typeof aboutHeroDataSchema>;

export default function AboutHeroSection({
  content,
}: {
  content: AboutHeroContent;
}) {
  const imageSrc = content.backgroundImage || content.image;

  return (
    <section className="about-hero">
      <div className="about-hero__content section-shell">
        <div className="about-hero__copy">
          <h1 className="about-hero__title">
            <span className="about-hero__title-accent">
              {content.titleAccent}
            </span>
            <span className="about-hero__title-main">
              {content.titleMain}
            </span>
          </h1>
          <p className="about-hero__description">{content.description}</p>
        </div>

        <div className="about-hero__media">
          {imageSrc && (
            <div className="about-hero__image-frame">
              <CmsImage
                className="about-hero__image"
                src={imageSrc}
                alt={content.imageAlt ?? ""}
                width={600}
                height={480}
                decoding="async"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
