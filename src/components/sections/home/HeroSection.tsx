import type { z } from "zod";
import Image from "next/image";
import type { heroDataSchema } from "@/schemas/sections";
import HeroMedicalVisual from "./HeroMedicalVisual";

type HeroContent = z.infer<typeof heroDataSchema>;

const LEGACY_HERO_IMAGES = new Set([
  "/home/hero-bg.jpg",
  "/home/hero-bg.svg",
  "/home/hero-building.jpg",
  "/home/thea-hero-products.png",
  "",
]);

function resolveHeroImage(src?: string) {
  const trimmed = src?.trim() ?? "";
  if (!trimmed || LEGACY_HERO_IMAGES.has(trimmed)) {
    return "/home/thea medical.png";
  }
  return trimmed;
}

function ShieldIcon() {
  return (
    <svg
      className="thea-hero__badge-icon"
      viewBox="0 0 16 16"
      width="13"
      height="13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 1.5L2.75 3.75V7.5C2.75 10.55 5.02 13.33 8 14.5C10.98 13.33 13.25 10.55 13.25 7.5V3.75L8 1.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M6 8.25L7.35 9.6L10.25 6.7"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroSection({
  content,
  pageSlug,
  anchorId,
}: {
  content: HeroContent;
  pageSlug?: string;
  anchorId?: string;
}) {
  const heroContent: HeroContent = pageSlug === "home"
    ? {
        badge: "MOHAP CERTIFIED MEDICAL SUPPLIER",
        title: ["Reliable Medical", "Supplies &", "Equipment", "Solutions"],
        description:
          "Delivering clinical excellence through premium pharmaceutical products and cutting-edge medical equipment solutions tailored for modern healthcare providers.",
        primaryAction: { label: "Contact Us", href: "/contact" },
        secondaryAction: { label: "View Catalog", href: "/products" },
        backgroundImage: "/home/thea medical.png",
        overlayLabel: "99.9%",
        overlayText: "Accuracy in medical supply distribution across UAE.",
      }
    : content;

  const customImage = resolveHeroImage(heroContent.backgroundImage);

  const badge =
    typeof heroContent.badge === "string" && heroContent.badge.trim() !== ""
      ? heroContent.badge
      : "MOHAP CERTIFIED MEDICAL SUPPLIER";

  const titleLines =
    Array.isArray(heroContent.title) && heroContent.title.length > 0
      ? heroContent.title
      : ["Reliable Medical", "Supplies &", "Equipment", "Solutions"];

  const description =
    typeof heroContent.description === "string" && heroContent.description.trim() !== ""
      ? heroContent.description
      : "Delivering clinical excellence through premium pharmaceutical products and cutting-edge medical equipment solutions tailored for modern healthcare providers.";

  const statValue = heroContent.overlayLabel?.trim() || "99.9%";
  const statText =
    heroContent.overlayText?.trim() ||
    "Accuracy in medical supply distribution across UAE.";

  const primaryLabel = heroContent.primaryAction?.label?.trim() || "Contact Us";
  const secondaryLabel = heroContent.secondaryAction?.label?.trim() || "View Catalog";
  const heroImageAlt = titleLines.join(" ").replace(/\s+/g, " ").trim();

  return (
    <section className="cx-hero thea-hero" id={anchorId ?? undefined}>
      <div className="thea-hero__shell">
        <div className="thea-hero__inner">
          <div className="thea-hero__copy">
            <p className="thea-hero__badge">
              <ShieldIcon />
              <span>{badge}</span>
            </p>

            <h1 className="thea-hero__title">
              {titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>

            <p className="thea-hero__description">{description}</p>

            <div className="thea-hero__actions">
              <a
                className="thea-hero__btn thea-hero__btn--primary"
                href={heroContent.primaryAction.href}
              >
                {primaryLabel}
              </a>
              <a
                className="thea-hero__btn thea-hero__btn--secondary"
                href={heroContent.secondaryAction.href}
              >
                {secondaryLabel}
              </a>
            </div>
          </div>

          <div className="thea-hero__visual">
            <div className="thea-hero__card">
              <div className="thea-hero__card-surface">
                {customImage ? (
                  <Image
                    className="thea-hero__image"
                    src={customImage}
                    alt={heroImageAlt || "Premium medical supplies and clinical equipment"}
                    width={584}
                    height={584}
                    priority
                  />
                ) : (
                  <HeroMedicalVisual />
                )}
              </div>

              <div className="thea-hero__stat">
                <p className="thea-hero__stat-value">{statValue}</p>
                <p className="thea-hero__stat-text">{statText}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
