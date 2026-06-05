import Link from "next/link";
import AdamClinicBrandIcon from "@/components/brand/AdamClinicBrandIcon";
import { normalizeSitePath } from "@/lib/site-path";

type FooterLink = { label: string; href: string };
type FooterMetaLink = { label: string; href: string; icon?: string };
export type FooterColumn =
  | { title: string; links: FooterLink[] }
  | { title: string; contact: Array<{ type: "location" | "phone" | "mail"; value: string }> }
  | { title: string; body: string };

function isLinkColumn(col: FooterColumn): col is { title: string; links: FooterLink[] } {
  return "links" in col && Array.isArray(col.links);
}

function isContactColumn(
  col: FooterColumn,
): col is { title: string; contact: Array<{ type: "location" | "phone" | "mail"; value: string }> } {
  return "contact" in col && Array.isArray(col.contact);
}

function normalizeContactType(type: string): "location" | "phone" | "mail" {
  if (type === "phone" || type === "mail" || type === "location") return type;
  if (type === "email") return "mail";
  return "location";
}

function resolveLegalLink(item: string | FooterMetaLink): FooterMetaLink {
  if (typeof item === "string") {
    return { label: item, href: "#" };
  }
  return item;
}

function ContactIcon({ type }: { type: "location" | "phone" | "mail" }) {
  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
        <path
          d="M7.25 4.5h2.35l1.15 3.85-1.55 1.15a9.5 9.5 0 0 0 4.35 4.35l1.15-1.55 3.85 1.15v2.35a1.75 1.75 0 0 1-1.75 1.75A13.25 13.25 0 0 1 5.5 6.25 1.75 1.75 0 0 1 7.25 4.5z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "mail") {
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
        <rect x="3.5" y="6.5" width="17" height="11" rx="2" stroke="currentColor" strokeWidth="1.65" />
        <path
          d="M3.5 8.5 12 14l8.5-5.5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path
        d="M12 20.25s5.75-4.05 5.75-8.75a5.75 5.75 0 1 0-11.5 0c0 4.7 5.75 8.75 5.75 8.75z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.5" r="2" stroke="currentColor" strokeWidth="1.65" />
    </svg>
  );
}

export default function SiteFooter({
  columns,
  meta,
}: {
  columns: FooterColumn[];
  meta: {
    brand: string;
    description: string;
    social: Array<string | FooterMetaLink>;
    copyright: string;
    legalTitle?: string;
    legal: Array<string | FooterMetaLink>;
  };
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const normalizedColumns = Array.isArray(columns) ? columns : [];
  const legalLinks = (meta.legal ?? []).map(resolveLegalLink);
  const legalTitle = meta.legalTitle?.trim() || "Legal";
  const quickLinksColumn = normalizedColumns.find(isLinkColumn);
  const contactColumn = normalizedColumns.find(isContactColumn);

  return (
    <footer className="site-footer site-footer--thea site-footer--adam">
      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand-col">
            <Link className="site-footer__brand-row" href="/" aria-label={`${meta.brand} home`}>
              <AdamClinicBrandIcon
                className="site-footer__logo brand__icon brand__icon--medkit"
                size={32}
              />
              <span className="site-footer__brand">{meta.brand}</span>
            </Link>
            {meta.description ? (
              <p className="site-footer__description">{meta.description}</p>
            ) : null}
          </div>

          {quickLinksColumn ? (
            <nav
              className="site-footer__col site-footer__col--links"
              aria-label={quickLinksColumn.title}
            >
              <p className="site-footer__col-heading">{quickLinksColumn.title}</p>
              <ul className="site-footer__links">
                {quickLinksColumn.links.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link href={normalizeSitePath(item.href, "/")}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {legalLinks.length > 0 ? (
            <nav className="site-footer__col site-footer__col--links" aria-label={legalTitle}>
              <p className="site-footer__col-heading">{legalTitle}</p>
              <ul className="site-footer__links">
                {legalLinks.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <Link href={normalizeSitePath(item.href, "/")}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}

          {contactColumn ? (
            <div className="site-footer__col site-footer__col--contact">
              <p className="site-footer__col-heading">{contactColumn.title}</p>
              <ul className="site-footer__contact">
                {contactColumn.contact.map((item, index) => {
                  const contactType = normalizeContactType(item.type);
                  return (
                    <li key={`${contactType}-${index}`} className="site-footer__contact-item">
                      <span className="site-footer__contact-icon-wrap" aria-hidden="true">
                        <span className="site-footer__contact-icon">
                          <ContactIcon type={contactType} />
                        </span>
                      </span>
                      {contactType === "mail" ? (
                        <a className="site-footer__contact-value" href={`mailto:${item.value}`}>
                          {item.value}
                        </a>
                      ) : contactType === "phone" ? (
                        <a
                          className="site-footer__contact-value"
                          href={`tel:${item.value.replace(/[^\d+]/g, "")}`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="site-footer__contact-value">{item.value}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="site-footer__bar">
          {meta.copyright ? (
            <p className="site-footer__copyright">{meta.copyright}</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
