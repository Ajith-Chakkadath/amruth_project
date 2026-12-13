import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { productsCatalogShowcaseDataSchema } from "@/schemas/sections";
import { adamClinicProductsCatalogShowcaseDefaults } from "@/data/adam-clinic-products-sections";

type Content = z.infer<typeof productsCatalogShowcaseDataSchema>;

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 17 17 7M17 7H9M17 7v8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProductsCatalogShowcaseSection({ content }: { content: Content }) {
  const fallback = adamClinicProductsCatalogShowcaseDefaults;
  const badge = content.badge?.trim() || fallback.badge;
  const titleLead = content.titleLead?.trim() || fallback.titleLead;
  const titleHighlight = content.titleHighlight?.trim() || fallback.titleHighlight;
  const description = content.description?.trim() || fallback.description;
  const featured = content.featured ?? fallback.featured;
  const equipment = content.equipment ?? fallback.equipment;
  const surgical = content.surgical ?? fallback.surgical;
  const consumables = content.consumables ?? fallback.consumables;
  const secondaryBanner = content.secondaryBanner ?? fallback.secondaryBanner;
  const quality = content.quality ?? fallback.quality;

  return (
    <section className="adam-clinic-products-showcase">
      <div className="adam-clinic-products-showcase__shell">
        <header className="adam-clinic-products-showcase__header">
          <p className="adam-clinic-products-showcase__badge">{badge}</p>
          <h2 className="adam-clinic-products-showcase__title">
            {titleLead} <span>{titleHighlight}</span>
          </h2>
          <p className="adam-clinic-products-showcase__description">{description}</p>
        </header>

        <div className="adam-clinic-products-showcase__grid">
          <article className="adam-clinic-products-showcase__card adam-clinic-products-showcase__card--featured">
            <div className="adam-clinic-products-showcase__media">
              {featured.image ? (
                <MarketingImage src={featured.image} alt={featured.title} className="adam-clinic-products-showcase__image" />
              ) : (
                <div className="adam-clinic-products-showcase__image-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="adam-clinic-products-showcase__body">
              <h3>{featured.title}</h3>
              <p>{featured.description}</p>
              <span className="adam-clinic-products-showcase__link">
                {featured.linkLabel} <ArrowIcon className="adam-clinic-products-showcase__link-icon" />
              </span>
            </div>
          </article>

          <article className="adam-clinic-products-showcase__card adam-clinic-products-showcase__card--equipment">
            <div className="adam-clinic-products-showcase__media">
              {equipment.image ? (
                <MarketingImage src={equipment.image} alt={equipment.title} className="adam-clinic-products-showcase__image" />
              ) : (
                <div className="adam-clinic-products-showcase__image-placeholder adam-clinic-products-showcase__image-placeholder--teal" aria-hidden="true" />
              )}
            </div>
            <div className="adam-clinic-products-showcase__body">
              <h3>{equipment.title}</h3>
              <p>{equipment.description}</p>
              <button type="button">{equipment.buttonLabel}</button>
            </div>
          </article>

          <article className="adam-clinic-products-showcase__card adam-clinic-products-showcase__card--surgical">
            <div className="adam-clinic-products-showcase__media">
              {surgical.image ? (
                <MarketingImage src={surgical.image} alt={surgical.title} className="adam-clinic-products-showcase__image" />
              ) : (
                <div className="adam-clinic-products-showcase__image-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="adam-clinic-products-showcase__body">
              <h3>{surgical.title}</h3>
              <p>{surgical.description}</p>
            </div>
          </article>

          <article className="adam-clinic-products-showcase__card adam-clinic-products-showcase__card--consumables">
            <div className="adam-clinic-products-showcase__media">
              {consumables.image ? (
                <MarketingImage src={consumables.image} alt={consumables.title} className="adam-clinic-products-showcase__image" />
              ) : (
                <div className="adam-clinic-products-showcase__image-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="adam-clinic-products-showcase__body">
              <h3>{consumables.title}</h3>
              <p>{consumables.description}</p>
              <span className="adam-clinic-products-showcase__link">
                {consumables.linkLabel} <ArrowIcon className="adam-clinic-products-showcase__link-icon" />
              </span>
            </div>
          </article>
        </div>

        <article className="adam-clinic-products-showcase__banner">
          <div className="adam-clinic-products-showcase__banner-media">
            {secondaryBanner.image ? (
              <MarketingImage src={secondaryBanner.image} alt={secondaryBanner.title} className="adam-clinic-products-showcase__image" />
            ) : (
              <div className="adam-clinic-products-showcase__image-placeholder adam-clinic-products-showcase__image-placeholder--navy" aria-hidden="true" />
            )}
          </div>
          <div className="adam-clinic-products-showcase__banner-body">
            <h3>{secondaryBanner.title}</h3>
            <p>{secondaryBanner.description}</p>
            <div className="adam-clinic-products-showcase__tags">
              {secondaryBanner.tags.map((tag) => (
                <span key={tag} className="adam-clinic-products-showcase__tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>

        <section className="adam-clinic-products-showcase__quality" aria-label="Quality assurance">
          <div className="adam-clinic-products-showcase__quality-copy">
            <h3>{quality.title}</h3>
            <p>{quality.description}</p>
          </div>
          <div className="adam-clinic-products-showcase__quality-certs">
            {quality.certifications.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}




