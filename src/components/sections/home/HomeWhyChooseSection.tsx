import type { z } from "zod";
import type { homeWhyChooseDataSchema } from "@/schemas/sections";
import { adamClinicHomeWhyChooseDefaults } from "@/data/adam-clinic-home-sections";
import HomeWhyChooseIcon from "./HomeWhyChooseIcon";

type HomeWhyChooseContent = z.infer<typeof homeWhyChooseDataSchema>;

const DEFAULT_WHY_IMAGE = "/home/Clinic-Interior.jpg";
const WHY_IMAGE_ALIASES: Record<string, string> = {
  "/home/clinic-interior.svg": DEFAULT_WHY_IMAGE,
  "/home/clinic-interior.jpg": DEFAULT_WHY_IMAGE,
  "/home/hero-bg.jpg": DEFAULT_WHY_IMAGE,
  "/home/headquarters.png": DEFAULT_WHY_IMAGE,
};

function resolveWhyImage(src?: string) {
  const requested = src?.trim() || "";
  return WHY_IMAGE_ALIASES[requested] || requested || DEFAULT_WHY_IMAGE;
}

export default function HomeWhyChooseSection({
  content,
  anchorId,
}: {
  content: HomeWhyChooseContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || adamClinicHomeWhyChooseDefaults.eyebrow;
  const title = content.title?.trim() || adamClinicHomeWhyChooseDefaults.title;
  const description =
    content.description?.trim() || adamClinicHomeWhyChooseDefaults.description;
  const image = resolveWhyImage(content.image || adamClinicHomeWhyChooseDefaults.image);
  const items = content.items?.length > 0 ? content.items : adamClinicHomeWhyChooseDefaults.items;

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
              {/* eslint-disable-next-line @next/next/no-img-element */}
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
