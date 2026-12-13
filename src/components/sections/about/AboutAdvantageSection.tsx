import Image from "next/image";
import type { z } from "zod";
import type { aboutAdvantageDataSchema } from "@/schemas/sections";
import { staynexAboutAdvantageDefaults } from "@/data/staynex-about-sections";

type AboutAdvantageContent = z.infer<typeof aboutAdvantageDataSchema>;

type FeaturePoint = { title: string; description: string };

function resolveTitle(content: AboutAdvantageContent) {
  if (typeof content.title === "string" && content.title.trim()) {
    return content.title.trim();
  }
  if (Array.isArray(content.title) && content.title.length > 0) {
    return content.title.join(" ");
  }
  return staynexAboutAdvantageDefaults.title;
}

function resolvePoints(content: AboutAdvantageContent): FeaturePoint[] {
  const points = content.points ?? staynexAboutAdvantageDefaults.points;
  return points.map((point) => {
    if (typeof point === "string") {
      return { title: point, description: "" };
    }
    return {
      title: point.title,
      description: point.description,
    };
  });
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 10.25 8.75 12.5 13.5 7.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutAdvantageSection({ content }: { content: AboutAdvantageContent }) {
  const title = resolveTitle(content);
  const points = resolvePoints(content);
  const primaryImage = content.image?.trim() || staynexAboutAdvantageDefaults.image;
  const secondaryImage =
    content.secondaryImage?.trim() || staynexAboutAdvantageDefaults.secondaryImage;

  return (
    <section className="staynex-about-expertise">
      <div className="staynex-about-expertise__shell">
        <div className="staynex-about-expertise__inner">
          <div className="staynex-about-expertise__media">
            <div className="staynex-about-expertise__image-stack">
              <div className="staynex-about-expertise__image-frame staynex-about-expertise__image-frame--primary">
                <Image
                  className="staynex-about-expertise__image"
                  src={primaryImage}
                  alt={`${title} — primary market expertise image`}
                  width={420}
                  height={525}
                  decoding="async"
                  loading="lazy"
                />
              </div>
              {secondaryImage ? (
                <div className="staynex-about-expertise__image-frame staynex-about-expertise__image-frame--secondary">
                  <Image
                    className="staynex-about-expertise__image"
                    src={secondaryImage}
                    alt={`${title} — supporting market insight image`}
                    width={380}
                    height={475}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className="staynex-about-expertise__copy">
            <h2 className="staynex-about-expertise__title">{title}</h2>
            <ul className="staynex-about-expertise__features">
              {points.map((point) => (
                <li key={point.title} className="staynex-about-expertise__feature">
                  <span className="staynex-about-expertise__check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <div>
                    <h3 className="staynex-about-expertise__feature-title">{point.title}</h3>
                    {point.description ? (
                      <p className="staynex-about-expertise__feature-text">{point.description}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
