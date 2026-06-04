import type { z } from "zod";
import type { heroDataSchema } from "@/schemas/sections";
import HeroFeatureIcon from "@/components/sections/home/HeroFeatureIcon";
import { adamHomeHeroFeatureCardDefaults } from "@/data/thea-hero-feature-icon-options";

type HeroContent = z.infer<typeof heroDataSchema>;
type HeroFeatureCard = (typeof adamHomeHeroFeatureCardDefaults)[number];

const LEGACY_HERO_IMAGES = new Set([
  "/home/hero-bg.jpg",
  "/home/hero-bg.svg",
  "/home/hero-building.jpg",
  "/home/thea-hero-products.png",
  "",
]);

const DEFAULT_HERO_IMAGE = "/home/hero-doctor.svg";

function resolveHeroImage(src?: string) {
  const trimmed = src?.trim() ?? "";
  if (!trimmed || LEGACY_HERO_IMAGES.has(trimmed)) {
    return DEFAULT_HERO_IMAGE;
  }
  return trimmed;
}

function StarIcon() {
  return (
    <svg
      className="thea-hero__badge-icon"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 1.5L9.85 5.9L14.5 6.45L11.25 9.6L12.2 14.2L8 12L3.8 14.2L4.75 9.6L1.5 6.45L6.15 5.9L8 1.5Z"
        fill="#F59E0B"
        stroke="#F59E0B"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function resolveFeatureCards(content: HeroContent): HeroFeatureCard[] {
  const cards = content.featureCards;
  if (Array.isArray(cards) && cards.length > 0) {
    return cards.map((card) => ({
      icon: card.icon?.trim() || "calendar",
      iconTone: card.iconTone === "red" ? "red" : "blue",
      title: card.title?.trim() || "",
      description: card.description?.trim() || "",
      linkLabel: card.linkLabel?.trim() || "",
      href: card.href?.trim() || "/contact",
    }));
  }
  return adamHomeHeroFeatureCardDefaults;
}

export default function HeroSection({
  content,
  anchorId,
}: {
  content: HeroContent;
  pageSlug?: string;
  anchorId?: string;
}) {
  const heroImage = resolveHeroImage(content.backgroundImage);
  const featureCards = resolveFeatureCards(content);

  const badge =
    typeof content.badge === "string" && content.badge.trim() !== ""
      ? content.badge
      : "Trustworthy Healthcare";

  const titleLines =
    Array.isArray(content.title) && content.title.length > 0
      ? content.title
      : ["Your Health,", "Our Priority"];

  const description =
    typeof content.description === "string" && content.description.trim() !== ""
      ? content.description
      : "Experience world-class healthcare with a personal touch. Our dedicated team is here to ensure your well-being at every step with advanced technology and compassionate care.";

  const primaryLabel = content.primaryAction?.label?.trim() || "Get Started Today";
  const secondaryLabel = content.secondaryAction?.label?.trim() || "Learn More";

  const accentLine = titleLines[titleLines.length - 1];
  const regularLines = titleLines.length > 1 ? titleLines.slice(0, -1) : [];

  return (
    <section className="cx-hero thea-hero" id={anchorId ?? undefined}>
      <div className="thea-hero__shell">
        <div className="thea-hero__inner">
          <div className="thea-hero__copy">
            <p className="thea-hero__badge">
              <StarIcon />
              <span>{badge}</span>
            </p>

            <h1 className="thea-hero__title">
              {regularLines.map((line) => (
                <span key={line} className="thea-hero__title-line">
                  {line}
                </span>
              ))}
              <span className="thea-hero__title-accent">{accentLine}</span>
            </h1>

            <p className="thea-hero__description">{description}</p>

            <div className="thea-hero__actions">
              <a
                className="thea-hero__btn thea-hero__btn--primary"
                href={content.primaryAction.href}
              >
                {primaryLabel}
              </a>
              <a
                className="thea-hero__btn thea-hero__btn--secondary"
                href={content.secondaryAction.href}
              >
                {secondaryLabel}
              </a>
            </div>
          </div>

          <div className="thea-hero__visual">
            <div className="thea-hero__card">
              <div className="thea-hero__card-surface">
                <img
                  className="thea-hero__image"
                  src={heroImage}
                  alt="Professional doctor ready to provide care"
                  width={584}
                  height={584}
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="thea-hero__features">
          {featureCards.map((card, index) => {
            const tone = card.iconTone === "red" ? "red" : "blue";
            return (
              <article
                key={`${card.title}-${index}`}
                className="thea-hero__feature-card"
              >
                <div className={`thea-hero__feature-icon thea-hero__feature-icon--${tone}`}>
                  <HeroFeatureIcon name={card.icon} />
                </div>
                <h2 className="thea-hero__feature-title">{card.title}</h2>
                <p className="thea-hero__feature-desc">{card.description}</p>
                <a
                  className={`thea-hero__feature-link thea-hero__feature-link--${tone}`}
                  href={card.href}
                >
                  <span>{card.linkLabel}</span>
                  {tone === "red" ? (
                    <HeroFeatureIcon
                      name="phone"
                      className="thea-hero__feature-link-icon"
                    />
                  ) : null}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
