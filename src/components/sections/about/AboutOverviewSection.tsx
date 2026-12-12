import type { z } from "zod";
import Image from "next/image";
import type { aboutOverviewDataSchema } from "@/schemas/sections";
import { aboutSectionImageAlt } from "@/lib/image-alt";

type AboutOverviewContent = z.infer<typeof aboutOverviewDataSchema>;

const AboutOverviewSection = ({ content }: { content: AboutOverviewContent }) => {
  const [primaryStat, secondaryStat] = content.stats;
  const [primaryImageRaw, secondaryImageRaw] = content.images;
  const primaryImage = primaryImageRaw || "/home/hero-bg.jpg";
  const secondaryImage = secondaryImageRaw || "/home/headquarters.png";

  return (
    <section className="about-intro">
      <div className="section-shell about-intro__content">
        <div className="about-intro__copy">
          <p className="section-label about-intro__eyebrow">{content.eyebrow}</p>
          <h2 className="about-intro__title">{content.title}</h2>
          <div className="about-intro__body">
            <p className="about-intro__paragraph">{content.description}</p>
            <p className="about-intro__paragraph">{content.subDescription}</p>
          </div>
          <div className="about-intro__stats" aria-label="Company impact metrics">
            <div className="about-intro__stat">
              <p className="about-intro__stat-value">{primaryStat?.value ?? ""}</p>
              <p className="about-intro__stat-label">{primaryStat?.label ?? ""}</p>
            </div>
            <div className="about-intro__stat">
              <p className="about-intro__stat-value">{secondaryStat?.value ?? ""}</p>
              <p className="about-intro__stat-label">{secondaryStat?.label ?? ""}</p>
            </div>
          </div>
        </div>

        <div className="about-intro__media">
          <div className="about-intro__image-stack">
            <div className="about-intro__image-frame about-intro__image-frame--primary">
              <Image
                src={primaryImage}
                alt={aboutSectionImageAlt({
                  title: content.title,
                  context: content.eyebrow,
                  variant: "primary",
                })}
                width={760}
                height={560}
                decoding="async"
                unoptimized={primaryImage.startsWith("http")}
                className="about-intro__image"
              />
            </div>
            <div className="about-intro__image-frame about-intro__image-frame--secondary">
              <Image
                src={secondaryImage}
                alt={aboutSectionImageAlt({
                  title: content.title,
                  context: content.eyebrow,
                  variant: "secondary",
                })}
                width={620}
                height={420}
                decoding="async"
                unoptimized={secondaryImage.startsWith("http")}
                className="about-intro__image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOverviewSection;
