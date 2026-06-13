"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PropertyListing } from "@/lib/property-utils";

function AmenityIcon({ name }: { name?: string }) {
  const key = (name ?? "star").toLowerCase();
  const paths: Record<string, React.ReactNode> = {
    pool: (
      <path
        d="M4 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ),
    gym: (
      <>
        <path d="M6 10h12M8 7v6M16 7v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 10h2M18 10h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    cinema: (
      <>
        <rect x="4" y="7" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 10l4 2-4 2V10z" fill="currentColor" />
      </>
    ),
    wine: (
      <>
        <path d="M9 4h6l-1 7a3 3 0 0 1-4 0L9 4z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 11v7M9 18h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    smart: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 12h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    spa: (
      <>
        <path d="M12 4c2 3 4 4 4 7a4 4 0 0 1-8 0c0-3 2-4 4-7z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 18h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    star: (
      <path
        d="M12 3.5 14.2 8.4l5.3.8-3.8 3.7.9 5.3L12 15.8 7.4 18.2l.9-5.3-3.8-3.7 5.3-.8L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    ),
  };

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      {paths[key] ?? paths.star}
    </svg>
  );
}

function FeatureIcon({ type }: { type: "area" | "beds" | "baths" | "parking" }) {
  if (type === "beds") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path d="M4 12h16v6H4z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 12V9a3 3 0 0 1 6 0v3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "baths") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path d="M5 13h14v4H5z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 13V8a2 2 0 0 1 4 0" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "parking") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 9h2a2 2 0 0 1 0 4h-2V9z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 9h16M9 4v16" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function formatSqft(value: number) {
  return `${value.toLocaleString("en-US")} sqft`;
}

export default function PropertyDetailView({ property }: { property: PropertyListing }) {
  const [expanded, setExpanded] = useState(false);

  const gallery = useMemo(() => {
    const images =
      property.gallery && property.gallery.length > 0
        ? property.gallery.filter((item) => item.trim().length > 0)
        : property.image?.trim()
          ? [property.image.trim()]
          : [];
    return images;
  }, [property.gallery, property.image]);

  const heroImage = gallery[0] ?? "";
  const thumbImages = gallery.slice(1, 5);
  const address =
    property.address?.trim() ||
    property.locationDetail?.address?.trim() ||
    property.location;
  const description = property.description?.trim() ?? "";
  const descriptionFull = property.descriptionFull?.trim() ?? "";
  const hasMore = descriptionFull.length > description.length;
  const amenities = property.amenities ?? [];
  const agent = property.agent ?? {};
  const marketInsight = property.marketInsight ?? {};
  const locationDetail = property.locationDetail ?? {};
  const mapImage = locationDetail.mapImage?.trim();
  const mapEmbedUrl = locationDetail.mapEmbedUrl?.trim();
  const pinLabel = locationDetail.pinLabel?.trim() || property.name;
  const mapsUrl =
    locationDetail.mapsUrl?.trim() ||
    (address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
      : undefined);

  const features = [
    {
      label: "Total Area",
      value: formatSqft(property.sqft),
      icon: "area" as const,
    },
    {
      label: "Bedrooms",
      value: property.bedsLabel?.trim() || `${property.beds} Bedrooms`,
      icon: "beds" as const,
    },
    {
      label: "Bathrooms",
      value: property.bathsLabel?.trim() || `${property.baths} Bathrooms`,
      icon: "baths" as const,
    },
    {
      label: "Parking",
      value: `${property.parking ?? 0} Spaces`,
      icon: "parking" as const,
    },
  ];

  const contactHref = property.ctaContactHref?.trim() || "/contact";
  const callHref =
    property.ctaCallHref?.trim() ||
    (agent.phone ? `tel:${agent.phone.replace(/\s/g, "")}` : "/contact");
  const tourHref = property.ctaTourHref?.trim() || "/contact";

  return (
    <div className="staynex-property-detail">
      <div className="staynex-property-detail__shell">
        <nav className="staynex-property-detail__breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/properties">Properties</Link>
          <span aria-hidden="true">/</span>
          <span>{property.name}</span>
        </nav>

        {heroImage ? (
          <div className="staynex-property-detail__gallery">
            <figure className="staynex-property-detail__gallery-main">
              <img src={heroImage} alt="" width={1200} height={720} decoding="async" />
            </figure>
            <div className="staynex-property-detail__gallery-grid">
              {thumbImages.map((image, index) => (
                <figure
                  key={`${image}-${index}`}
                  className={`staynex-property-detail__gallery-thumb${
                    index === thumbImages.length - 1 && gallery.length > 5
                      ? " staynex-property-detail__gallery-thumb--overlay"
                      : ""
                  }`}
                >
                  <img src={image} alt="" width={400} height={300} loading="lazy" decoding="async" />
                  {index === thumbImages.length - 1 && gallery.length > 5 ? (
                    <span className="staynex-property-detail__gallery-more">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                        <rect x="3" y="5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                        <rect x="14" y="5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                      Show All Photos
                    </span>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        <div className="staynex-property-detail__layout">
          <div className="staynex-property-detail__main">
            <header className="staynex-property-detail__header">
              <div className="staynex-property-detail__heading">
                <h1 className="staynex-property-detail__title">{property.name}</h1>
                <p className="staynex-property-detail__header-location">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                    <path
                      d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {address}
                </p>
              </div>
              <div className="staynex-property-detail__price-block">
                <span className="staynex-property-detail__price-label">Asking Price</span>
                <p className="staynex-property-detail__price">{property.price}</p>
              </div>
            </header>

            <div className="staynex-property-detail__features">
              {features.map((feature) => (
                <article key={feature.label} className="staynex-property-detail__feature">
                  <span className="staynex-property-detail__feature-icon" aria-hidden="true">
                    <FeatureIcon type={feature.icon} />
                  </span>
                  <div>
                    <p className="staynex-property-detail__feature-label">{feature.label}</p>
                    <p className="staynex-property-detail__feature-value">{feature.value}</p>
                  </div>
                </article>
              ))}
            </div>

            {description ? (
              <section className="staynex-property-detail__section">
                <h2 className="staynex-property-detail__section-title">Property Description</h2>
                <p className="staynex-property-detail__description">
                  {expanded && descriptionFull ? descriptionFull : description}
                </p>
                {hasMore ? (
                  <button
                    type="button"
                    className="staynex-property-detail__read-more"
                    onClick={() => setExpanded((value) => !value)}
                  >
                    {expanded ? "Read less" : "Read more"}
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
                      <path
                        d={expanded ? "M6 14l6-6 6 6" : "M6 10l6 6 6-6"}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                ) : null}
              </section>
            ) : null}

            {amenities.length > 0 ? (
              <section className="staynex-property-detail__section">
                <h2 className="staynex-property-detail__section-title">World-Class Amenities</h2>
                <ul className="staynex-property-detail__amenities">
                  {amenities.map((amenity, index) => (
                    <li key={`${amenity.label}-${index}`}>
                      <span className="staynex-property-detail__amenity-icon" aria-hidden="true">
                        <AmenityIcon name={amenity.icon} />
                      </span>
                      <span>{amenity.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="staynex-property-detail__sidebar">
            <article className="staynex-property-detail__agent-card">
              {agent.image ? (
                <img
                  className="staynex-property-detail__agent-photo"
                  src={agent.image}
                  alt=""
                  width={72}
                  height={72}
                />
              ) : null}
              <div className="staynex-property-detail__agent-copy">
                <h3 className="staynex-property-detail__agent-name">
                  {agent.name ?? "Listing Agent"}
                </h3>
                <p className="staynex-property-detail__agent-title">
                  {agent.title ?? "Luxury Portfolio Director"}
                </p>
              </div>
              <div className="staynex-property-detail__agent-actions">
                <a className="staynex-property-detail__btn staynex-property-detail__btn--primary" href={contactHref}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                    <rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3 8l9 6 9-6" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  Contact Agent
                </a>
                <a className="staynex-property-detail__btn staynex-property-detail__btn--secondary" href={callHref}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                    <path
                      d="M6.5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.8 5.8L13 14l4 1.5v3a2 2 0 0 1-2 1.8A14 14 0 0 1 4.7 8.5 2 2 0 0 1 6.5 4z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  {agent.phone ?? "Call Agent"}
                </a>
                <a className="staynex-property-detail__btn staynex-property-detail__btn--secondary" href={tourHref}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  Schedule a Tour
                </a>
              </div>
              <p className="staynex-property-detail__agent-meta">
                {property.propertyId ? <span>Property ID: {property.propertyId}</span> : null}
                {property.listedAgo ? <span>{property.listedAgo}</span> : null}
              </p>
            </article>

            {marketInsight.text ? (
              <article className="staynex-property-detail__insight-card">
                <h3 className="staynex-property-detail__insight-title">
                  {marketInsight.title ?? "Market Insight"}
                </h3>
                <p className="staynex-property-detail__insight-text">{marketInsight.text}</p>
                {typeof marketInsight.progressPercent === "number" ? (
                  <div
                    className="staynex-property-detail__insight-bar"
                    role="presentation"
                    style={{ width: `${marketInsight.progressPercent}%` }}
                  />
                ) : null}
              </article>
            ) : null}
          </aside>
        </div>

        <section className="staynex-property-detail__location">
          <h2 className="staynex-property-detail__section-title">Location</h2>
          <div className="staynex-property-detail__map">
            {mapImage ? (
              <img
                className="staynex-property-detail__map-media"
                src={mapImage}
                alt=""
                width={1200}
                height={480}
                loading="lazy"
                decoding="async"
              />
            ) : mapEmbedUrl ? (
              <iframe
                className="staynex-property-detail__map-media"
                title={`Map for ${property.name}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div
                className="staynex-property-detail__map-fallback staynex-property-detail__map-media"
                aria-hidden="true"
              />
            )}

            {pinLabel ? (
              <div className="staynex-property-detail__map-pin">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                  <path
                    d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <circle cx="12" cy="11" r="2.5" fill="currentColor" stroke="none" />
                </svg>
                <span>{pinLabel}</span>
              </div>
            ) : null}

            {locationDetail.distances || mapsUrl ? (
              <div className="staynex-property-detail__map-bar">
                {locationDetail.distances ? (
                  <p className="staynex-property-detail__map-distances">{locationDetail.distances}</p>
                ) : (
                  <span className="staynex-property-detail__map-distances">{address}</span>
                )}
                {mapsUrl ? (
                  <a
                    className="staynex-property-detail__map-link"
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Maps
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}
