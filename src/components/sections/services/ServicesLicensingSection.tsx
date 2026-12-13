import Link from "next/link";
import type { z } from "zod";
import type { servicesLicensingDataSchema } from "@/schemas/sections";
import SimpleIcon from "@/components/sections/SimpleIcon";

type ServicesLicensingContent = z.infer<typeof servicesLicensingDataSchema>;

const DEFAULT_EYEBROW = "HEALTHCARE SUPPLY SERVICES";

const DEFAULT_TITLE = ["Services &", "Licensing."];

const DEFAULT_DESCRIPTION =
  "Providing dependable pharmaceutical and medical equipment supply within a regulated healthcare framework. Precise. Authorized. Reliable.";

const DEFAULT_CARDS = [
  {
    title: "Pharmaceutical Supply",
    description:
      "Coordinated sourcing and delivery of essential medicines for healthcare providers and facilities.",
    linkLabel: "SUPPLY DETAILS →",
    linkHref: "/contact",
    icon: "blocks" as const,
  },
  {
    title: "Medical Equipment",
    description:
      "Equipment supply support for clinical environments, with clear specifications and dependable coordination.",
    linkLabel: "EQUIPMENT DETAILS →",
    linkHref: "/contact",
    icon: "shield-check" as const,
  },
];

const DEFAULT_LICENSES = [
  {
    licenseNumber: "THEA-UAE-2024-001",
    authority: "UAE Healthcare Supply",
    legalType: "Medical Products Supply",
    location: "UAE",
    status: "LICENSED",
  },
  {
    licenseNumber: "THEA-UAE-9932-A",
    authority: "Healthcare Provider Network",
    legalType: "Clinical Equipment Supply",
    location: "Dubai",
    status: "LICENSED",
  },
  {
    licenseNumber: "THEA-UAE-8812",
    authority: "Quality Assurance Program",
    legalType: "Healthcare Distribution Support",
    location: "International",
    status: "LICENSED",
  },
];

const DEFAULT_COMPLIANCE =
  "THEA MEDICAL STORE OPERATES UNDER STRICT HEALTHCARE SUPPLY REQUIREMENTS. PRODUCT SOURCING AND DELIVERY PROCESSES ARE REVIEWED FOR QUALITY, TRACEABILITY, AND SERVICE RELIABILITY.";

const DEFAULT_RELIABILITY_TITLE = "Institutional Reliability.";

const DEFAULT_RELIABILITY_DESCRIPTION =
  "Our service is built on accurate product information, rigorous coordination, and dependable support for healthcare teams.";

function BlocksIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="8" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="14" y="4" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <rect x="10" y="14" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10 11.5H14M17.5 11v3M13.5 17.5H14"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}

function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.5 5.5 5.2v5.8c0 4.6 2.8 8.2 6.5 9.8 3.7-1.6 6.5-5.2 6.5-9.8V5.2L12 2.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.2 10.8 14.5 15.5 9.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceCardIcon({ icon }: { icon?: string }) {
  if (icon === "shield-check") {
    return <ShieldCheckIcon className="sl-licensing__card-icon-svg" />;
  }
  if (icon === "blocks") {
    return <BlocksIcon className="sl-licensing__card-icon-svg" />;
  }
  return <SimpleIcon name={icon || "nodes"} className="sl-licensing__card-icon-svg" />;
}

export default function ServicesLicensingSection({
  content,
}: {
  content?: ServicesLicensingContent;
}) {
  const data = content ?? {};
  const eyebrow = data.eyebrow?.trim() || DEFAULT_EYEBROW;
  const titleLines = data.title && data.title.length > 0 ? data.title : DEFAULT_TITLE;
  const description = data.description?.trim() || DEFAULT_DESCRIPTION;
  const cards = data.cards && data.cards.length > 0 ? data.cards : DEFAULT_CARDS;
  const licenses = data.licenses && data.licenses.length > 0 ? data.licenses : DEFAULT_LICENSES;
  const complianceNotice = data.complianceNotice?.trim() || DEFAULT_COMPLIANCE;
  const reliabilityTitle = data.reliabilityTitle?.trim() || DEFAULT_RELIABILITY_TITLE;
  const reliabilityDescription =
    data.reliabilityDescription?.trim() || DEFAULT_RELIABILITY_DESCRIPTION;

  return (
    <section className="sl-licensing" aria-label="Services and licensing">
      <div className="sl-licensing__hero-band">
        <div className="section-shell">
          <header className="sl-licensing__hero">
            <p className="sl-licensing__eyebrow">{eyebrow}</p>
            <h1 className="sl-licensing__title">
              {titleLines.map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </h1>
            <p className="sl-licensing__lede">{description}</p>
          </header>
        </div>
      </div>

      <div className="sl-licensing__cards-band">
        <div className="section-shell">
          <div className="sl-licensing__cards">
            {cards.map((card) => (
              <article key={card.title} className="sl-licensing__card">
                <span className="sl-licensing__card-icon" aria-hidden="true">
                  <ServiceCardIcon icon={card.icon} />
                </span>
                <h3 className="sl-licensing__card-title">{card.title}</h3>
                <p className="sl-licensing__card-text">{card.description}</p>
                <a className="sl-licensing__card-link" href={card.linkHref || "/contact"}>
                  {card.linkLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="sl-licensing__registry">
        <div className="section-shell">
          <header className="sl-licensing__registry-header">
            <h2 className="sl-licensing__registry-title">LICENSING AUTHORITY</h2>
          </header>

          <div className="sl-licensing__table-wrap">
            <table className="sl-licensing__table">
              <thead>
                <tr>
                  <th scope="col">License Number</th>
                  <th scope="col">Authority</th>
                  <th scope="col">Legal Type</th>
                  <th scope="col">Location</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {licenses.map((row) => (
                  <tr key={row.licenseNumber}>
                    <td className="sl-licensing__cell-license">{row.licenseNumber}</td>
                    <td>{row.authority}</td>
                    <td>{row.legalType}</td>
                    <td>{row.location}</td>
                    <td>
                      <span className="sl-licensing__badge">{row.status ?? "LICENSED"}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="sl-licensing__compliance">
            <Link href="/about" className="sl-licensing__compliance-text">
              {complianceNotice}
            </Link>
            <span className="sl-licensing__compliance-watermark" aria-hidden="true">
              <SimpleIcon name="shield" className="sl-licensing__compliance-icon" />
            </span>
          </aside>
        </div>
      </div>

      <div className="sl-licensing__reliability">
        <div className="section-shell sl-licensing__reliability-inner">
          <h2 className="sl-licensing__reliability-title">{reliabilityTitle}</h2>
          <div className="sl-licensing__reliability-divider" aria-hidden="true" />
          <p className="sl-licensing__reliability-text">{reliabilityDescription}</p>
        </div>
      </div>
    </section>
  );
}
