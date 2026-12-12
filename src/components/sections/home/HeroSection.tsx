import type { z } from "zod";
import type { heroDataSchema } from "@/schemas/sections";
import CmsImage from "@/components/marketing/CmsImage";

type HeroContent = z.infer<typeof heroDataSchema>;

export default function HeroSection({
  content,
  anchorId,
}: {
  content: HeroContent;
  anchorId?: string;
}) {
  const heroBackgroundImage =
    typeof content.backgroundImage === "string" && content.backgroundImage.trim() !== ""
      ? content.backgroundImage
      : "/home/hero-bg.jpg";

  return (
    <section className="hero-section" id={anchorId ?? undefined}>
      <div className="hero-section__background" aria-hidden="true">
        <CmsImage
          className="hero-section__background-image"
          src={heroBackgroundImage}
          alt=""
          width={1600}
          height={900}
          priority
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="hero-section__gradient" aria-hidden="true" />
      <div className="hero-section__overlay" aria-hidden="true" />

      <div className="hero-section__content section-shell">
        <div className="hero-section__copy">
          <h1 className="hero-section__title">
            {content.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero-section__description">{content.description}</p>
          <div className="hero-section__actions">
            <a className="button hero-section__button hero-section__button--primary" href={content.primaryAction.href}>
              {content.primaryAction.label}
            </a>
            {content.secondaryAction && (
              <a className="button hero-section__button hero-section__button--secondary" href={content.secondaryAction.href}>
                {content.secondaryAction.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
