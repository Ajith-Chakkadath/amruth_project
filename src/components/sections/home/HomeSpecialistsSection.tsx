import type { z } from "zod";
import type { homeSpecialistsDataSchema } from "@/schemas/sections";
import { theaHomeSpecialistsDefaults } from "@/data/thea-home-sections";

type HomeSpecialistsContent = z.infer<typeof homeSpecialistsDataSchema>;
type PropertyItem = HomeSpecialistsContent["doctors"][number];

const PROPERTY_FALLBACKS = theaHomeSpecialistsDefaults.doctors;

function LocationIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M10 2.5a5 5 0 0 0-5 5c0 3.75 5 9.5 5 9.5s5-5.75 5-9.5a5 5 0 0 0-5-5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="7.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
      <path d="M3 14V9.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 14v1.5M17 14v1.5M5 7.5V6M15 7.5V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M4 11h12v2.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V11Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M7 8.5V6.5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
      <path d="M4 16 10 4l6 12H4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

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
  const properties =
    content.doctors && content.doctors.length > 0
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
                  <img
                    className="staynex-properties__image"
                    src={item.image}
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
                    <LocationIcon />
                    <span>{item.specialty}</span>
                  </p>
                  <ul className="staynex-properties__specs">
                    <li>
                      <BedIcon />
                      <span>{item.beds} Beds</span>
                    </li>
                    <li>
                      <BathIcon />
                      <span>{item.baths} Baths</span>
                    </li>
                    <li>
                      <AreaIcon />
                      <span>{formatSqft(item.sqft)}</span>
                    </li>
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
