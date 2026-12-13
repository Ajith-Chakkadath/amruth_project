import Image from "next/image";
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
  const title = content.title?.trim() || "About Staynex Real Estate";
  const description =
    content.description?.trim() ||
    "At Staynex Real Estate LLC, we stand as a trusted advisor for premium property decisions. Our commitment goes beyond simple listings; we provide a curated ecosystem of market insight and transaction support.";
  const description2 =
    content.description2?.trim() ||
    "With a focus on precision and discretion, we connect clients with exceptional residences, investment opportunities, and real estate guidance across key markets.";
  const image = content.image?.trim() || "";
  const missionTitle = content.missionTitle?.trim() || "Our Mission";
  const missionText =
    content.missionText?.trim() ||
    "Elevating property advisory through uncompromising integrity and client focus.";
  const visionTitle = content.visionTitle?.trim() || "Our Vision";
  const visionText =
    content.visionText?.trim() ||
    "To be the most trusted name in premium real estate advisory.";

  return (
    <section className="staynex-about" id={anchorId ?? undefined}>
      <div className="staynex-about__shell">
        <div className="staynex-about__inner">
          <div className="staynex-about__media">
            <div className="staynex-about__frame">
              {image ? (
                <Image
                  className="staynex-about__image"
                  src={image}
                  alt="Premium property interior representing Staynex Real Estate advisory"
                  width={480}
                  height={620}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="staynex-about__placeholder" aria-hidden="true">
                  <div className="staynex-about__flask staynex-about__flask--1" />
                  <div className="staynex-about__flask staynex-about__flask--2" />
                  <div className="staynex-about__flask staynex-about__flask--3" />
                  <div className="staynex-about__flask staynex-about__flask--4" />
                </div>
              )}
            </div>
          </div>

          <div className="staynex-about__copy">
            <span className="staynex-about__accent" aria-hidden="true" />
            <h2 className="staynex-about__title">{title}</h2>
            <p className="staynex-about__text">{description}</p>
            <p className="staynex-about__text">{description2}</p>

            <div className="staynex-about__cards">
              <article className="staynex-about__card">
                <h3 className="staynex-about__card-title">{missionTitle}</h3>
                <p className="staynex-about__card-text">{missionText}</p>
              </article>
              <article className="staynex-about__card">
                <h3 className="staynex-about__card-title">{visionTitle}</h3>
                <p className="staynex-about__card-text">{visionText}</p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
