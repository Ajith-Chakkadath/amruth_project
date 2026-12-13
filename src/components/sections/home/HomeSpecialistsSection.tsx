import Image from "next/image";
import type { z } from "zod";
import StaynexPropertySpecIcon from "@/components/icons/StaynexPropertySpecIcon";
import type { homeSpecialistsDataSchema } from "@/schemas/sections";
import { theaHomeSpecialistsDefaults } from "@/data/staynex-home-sections";
import {
  STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS,
  normalizeStaynexPropertySpecIcon,
} from "@/data/staynex-property-spec-icon-options";
type HomeSpecialistsContent = z.infer<typeof homeSpecialistsDataSchema>;
type PropertyItem = HomeSpecialistsContent["doctors"][number];

const PROPERTY_FALLBACKS = theaHomeSpecialistsDefaults.doctors;
const PROPERTY_ICON_SIZE = 14;
const PROPERTY_ICON_STROKE = 1.75;

function resolveProperty(item: PropertyItem, index: number): PropertyItem {
  const fallback = PROPERTY_FALLBACKS[index % PROPERTY_FALLBACKS.length];
  return {
    name: item.name?.trim() || fallback.name,
    specialty: item.specialty?.trim() || fallback.specialty,
    image: item.image?.trim() || fallback.image,
    price: item.price?.trim() || fallback.price,
    badge: item.badge?.trim() || fallback.badge,
    badgeVariant: item.badgeVariant ?? fallback.badgeVariant,
    beds: item.beds ?? fallback.beds,
    baths: item.baths ?? fallback.baths,
    sqft: item.sqft ?? fallback.sqft,
  };
}

function formatSqft(value?: number) {
  if (!value) return "";
  return `${value.toLocaleString()} sqft`;
}

export default function HomeSpecialistsSection({
  content,
  anchorId,
}: {
  content: HomeSpecialistsContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || theaHomeSpecialistsDefaults.title;
  const description =
    content.description?.trim() || theaHomeSpecialistsDefaults.description;
  const viewAllLabel =
    content.viewAllLabel?.trim() || theaHomeSpecialistsDefaults.viewAllLabel;
  const viewAllHref = content.viewAllHref?.trim() || theaHomeSpecialistsDefaults.viewAllHref;
  const locationIcon = normalizeStaynexPropertySpecIcon(
    content.locationIcon,
    STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.location,
  );
  const bedsIcon = normalizeStaynexPropertySpecIcon(
    content.bedsIcon,
    STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.beds,
  );
  const bathsIcon = normalizeStaynexPropertySpecIcon(
    content.bathsIcon,
    STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.baths,
  );
  const areaIcon = normalizeStaynexPropertySpecIcon(
    content.areaIcon,
    STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.area,
  );
  const properties =    content.doctors && content.doctors.length > 0
      ? content.doctors
      : theaHomeSpecialistsDefaults.doctors;

  return (
    <section className="staynex-properties" id={anchorId ?? "featured-properties"}>
      <div className="staynex-properties__shell">
        <header className="staynex-properties__header">
          <div className="staynex-properties__heading">
            <h2 className="staynex-properties__title">{title}</h2>
            <p className="staynex-properties__description">{description}</p>
          </div>
          <a className="staynex-properties__view-all" href={viewAllHref}>
            {viewAllLabel} <span aria-hidden="true">→</span>
          </a>
        </header>

        <div className="staynex-properties__grid">
          {properties.map((property, index) => {
            const item = resolveProperty(property, index);
            const badgeVariant = item.badgeVariant ?? "sale";

            return (
              <article key={`${item.name}-${index}`} className="staynex-properties__card">
                <div className="staynex-properties__media">
                  <span
                    className={`staynex-properties__badge staynex-properties__badge--${badgeVariant}`}
                  >
                    {item.badge}
                  </span>
                  <Image
                    className="staynex-properties__image"
                    src={item.image ?? "/home/headquarters.png"}
                    alt=""
                    width={400}
                    height={260}
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                <div className="staynex-properties__body">
                  <p className="staynex-properties__price">{item.price}</p>
                  <h3 className="staynex-properties__name">{item.name}</h3>
                  <p className="staynex-properties__location">
                    <StaynexPropertySpecIcon
                      name={locationIcon}
                      className="staynex-properties__spec-icon"
                      size={PROPERTY_ICON_SIZE}
                      strokeWidth={PROPERTY_ICON_STROKE}
                      fallback={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.location}
                    />
                    <span>{item.specialty}</span>
                  </p>
                  <ul className="staynex-properties__specs">
                    <li>
                      <StaynexPropertySpecIcon
                        name={bedsIcon}
                        className="staynex-properties__spec-icon"
                        size={PROPERTY_ICON_SIZE}
                        strokeWidth={PROPERTY_ICON_STROKE}
                        fallback={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.beds}
                      />
                      <span>{item.beds} Beds</span>
                    </li>
                    <li>
                      <StaynexPropertySpecIcon
                        name={bathsIcon}
                        className="staynex-properties__spec-icon"
                        size={PROPERTY_ICON_SIZE}
                        strokeWidth={PROPERTY_ICON_STROKE}
                        fallback={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.baths}
                      />
                      <span>{item.baths} Baths</span>
                    </li>
                    <li>
                      <StaynexPropertySpecIcon
                        name={areaIcon}
                        className="staynex-properties__spec-icon"
                        size={PROPERTY_ICON_SIZE}
                        strokeWidth={PROPERTY_ICON_STROKE}
                        fallback={STAYNEX_PROPERTY_SPEC_ICON_DEFAULTS.area}
                      />
                      <span>{formatSqft(item.sqft)}</span>
                    </li>
                  </ul>                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
