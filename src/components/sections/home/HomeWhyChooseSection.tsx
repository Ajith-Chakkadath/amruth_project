import Image from "next/image";
import type { z } from "zod";
import type { homeWhyChooseDataSchema } from "@/schemas/sections";
import { theaHomeWhyChooseDefaults } from "@/data/staynex-home-sections";
import HomeWhyChooseIcon from "./HomeWhyChooseIcon";

type HomeWhyChooseContent = z.infer<typeof homeWhyChooseDataSchema>;

const STAYNEX_WHY_ICON_BY_TITLE: Record<string, string> = {
  "Expert Verification": "expertVerification",
  "Global Reach": "globalReach",
  "Exclusive Access": "exclusiveAccess",
  "Concierge Service": "conciergeService",
};

export default function HomeWhyChooseSection({
  content,
  anchorId,
}: {
  content: HomeWhyChooseContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || theaHomeWhyChooseDefaults.title;
  const description =
    content.description?.trim() || theaHomeWhyChooseDefaults.description;
  const image = content.image?.trim() || theaHomeWhyChooseDefaults.image;
  const statValue = content.statValue?.trim() || theaHomeWhyChooseDefaults.statValue;
  const statLabel = content.statLabel?.trim() || theaHomeWhyChooseDefaults.statLabel;
  const items = content.items?.length > 0 ? content.items : theaHomeWhyChooseDefaults.items;

  return (
    <section className="staynex-why" id={anchorId ?? "investment"}>
      <div className="staynex-why__shell">
        <div className="staynex-why__inner">
          <div className="staynex-why__media">
            <figure className="staynex-why__figure">
              <Image
                className="staynex-why__image"
                src={image}
                alt="Professional real estate advisors in discussion"
                width={560}
                height={420}
                decoding="async"
                loading="lazy"
              />
              <figcaption className="staynex-why__stat">
                <span className="staynex-why__stat-value">{statValue}</span>
                <span className="staynex-why__stat-label">{statLabel}</span>
              </figcaption>
            </figure>
          </div>

          <div className="staynex-why__copy">
            <h2 className="staynex-why__title">{title}</h2>
            <p className="staynex-why__description">{description}</p>

            <ul className="staynex-why__features">
              {items.map((item) => {
                const itemDescription =
                  item.description?.trim() ||
                  theaHomeWhyChooseDefaults.items.find((entry) => entry.title === item.title)
                    ?.description ||
                  "";

                return (
                  <li key={item.title} className="staynex-why__feature">
                    <span className="staynex-why__icon-wrap" aria-hidden="true">
                      <HomeWhyChooseIcon
                        name={STAYNEX_WHY_ICON_BY_TITLE[item.title] ?? item.icon}
                        className="staynex-why__icon"
                      />
                    </span>
                    <div className="staynex-why__feature-copy">
                      <h3 className="staynex-why__feature-title">{item.title}</h3>
                      {itemDescription ? (
                        <p className="staynex-why__feature-text">{itemDescription}</p>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
