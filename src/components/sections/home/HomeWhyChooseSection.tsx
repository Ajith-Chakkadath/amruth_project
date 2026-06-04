import type { z } from "zod";
import type { homeWhyChooseDataSchema } from "@/schemas/sections";
import { theaHomeWhyChooseDefaults } from "@/data/thea-home-sections";
import HomeWhyChooseIcon from "./HomeWhyChooseIcon";

type HomeWhyChooseContent = z.infer<typeof homeWhyChooseDataSchema>;

export default function HomeWhyChooseSection({
  content,
  anchorId,
}: {
  content: HomeWhyChooseContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || theaHomeWhyChooseDefaults.eyebrow;
  const title = content.title?.trim() || theaHomeWhyChooseDefaults.title;
  const description =
    content.description?.trim() || theaHomeWhyChooseDefaults.description;
  const image = content.image?.trim() || theaHomeWhyChooseDefaults.image;
  const items = content.items?.length > 0 ? content.items : theaHomeWhyChooseDefaults.items;

  return (
    <section className="adam-why" id={anchorId ?? undefined}>
      <div className="adam-why__shell">
        <div className="adam-why__inner">
          <div className="adam-why__copy">
            <p className="adam-why__eyebrow">{eyebrow}</p>
            <h2 className="adam-why__title">{title}</h2>
            <p className="adam-why__description">{description}</p>

            <ul className="adam-why__features">
              {items.map((item) => (
                <li key={item.title} className="adam-why__feature">
                  <span className="adam-why__icon-wrap" aria-hidden="true">
                    <HomeWhyChooseIcon name={item.icon} className="adam-why__icon" />
                  </span>
                  <span className="adam-why__feature-title">{item.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="adam-why__media">
            <figure className="adam-why__figure">
              <img
                className="adam-why__image"
                src={image}
                alt="Modern clinic interior with welcoming reception area"
                width={560}
                height={420}
                decoding="async"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
