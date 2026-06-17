import type { z } from "zod";
import type { heroDataSchema } from "@/schemas/sections";

type HeroContent = z.infer<typeof heroDataSchema>;

const LEGACY_HERO_IMAGES = new Set([
  "/home/hero-bg.jpg",
  "/home/hero-bg.svg",
  "/home/hero-building.jpg",
  "/home/thea-hero-products.png",
  "/home/hero-doctor.svg",
  "",
]);

const DEFAULT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1600047509807-ba8f99d2cd7e?auto=format&fit=crop&w=1280&h=684&q=80";

function resolveHeroImage(src?: string) {
  const trimmed = src?.trim() ?? "";
  if (!trimmed || LEGACY_HERO_IMAGES.has(trimmed)) {
    return DEFAULT_HERO_IMAGE;
  }
  return trimmed;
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

  const titleLines =
    Array.isArray(content.title) && content.title.length > 0
      ? content.title
      : ["Find Your Dream Property"];

  const description =
    typeof content.description === "string" && content.description.trim() !== ""
      ? content.description
      : "Experience the pinnacle of luxury living with Staynex Real Estate LLC, curating the world's most prestigious addresses.";

  return (
    <section className="cx-hero thea-hero staynex-hero" id={anchorId ?? undefined}>
      <div className="staynex-hero__shell">
        <div className="staynex-hero__media">
          <img
            className="staynex-hero__image"
            src={heroImage}
            alt="Luxury villa with swimming pool"
            width={1280}
            height={684}
            decoding="async"
            fetchPriority="high"
          />
          <div className="staynex-hero__overlay" aria-hidden="true" />
          <div className="staynex-hero__content">
            <h1 className="staynex-hero__title">
              {titleLines.map((line) => (
                <span key={line} className="staynex-hero__title-line">
                  {line}
                </span>
              ))}
            </h1>
            <p className="staynex-hero__description">{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
