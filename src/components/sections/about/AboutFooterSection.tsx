import SiteNavLink from "@/components/layout/SiteNavLink";
import type { z } from "zod";
import type { aboutFooterDataSchema } from "@/schemas/sections";
import { adamClinicAboutFooterDefaults } from "@/data/adam-clinic-about-sections";
import { normalizeSiteNavHref } from "@/lib/site-path";

type AboutFooterContent = z.infer<typeof aboutFooterDataSchema>;

export default function AboutFooterSection({ content }: { content: AboutFooterContent }) {
  const brand = content.brand?.trim() || adamClinicAboutFooterDefaults.brand;
  const description = content.description?.trim() || adamClinicAboutFooterDefaults.description;
  const productsTitle = content.productsTitle?.trim() || adamClinicAboutFooterDefaults.productsTitle;
  const productLinks =
    content.productLinks && content.productLinks.length > 0
      ? content.productLinks
      : adamClinicAboutFooterDefaults.productLinks;
  const inquiriesTitle =
    content.inquiriesTitle?.trim() || adamClinicAboutFooterDefaults.inquiriesTitle;
  const phone = content.phone?.trim() || adamClinicAboutFooterDefaults.phone;
  const email = content.email?.trim() || adamClinicAboutFooterDefaults.email;
  const headquartersTitle =
    content.headquartersTitle?.trim() || adamClinicAboutFooterDefaults.headquartersTitle;
  const location = content.location?.trim() || adamClinicAboutFooterDefaults.location;
  const copyright = content.copyright?.trim() || adamClinicAboutFooterDefaults.copyright;

  return (
    <footer className="adam-clinic-about-footer" aria-label="Site footer">
      <div className="adam-clinic-about-footer__shell">
        <div className="adam-clinic-about-footer__grid">
          <div className="adam-clinic-about-footer__brand-col">
            <p className="adam-clinic-about-footer__brand">{brand}</p>
            <p className="adam-clinic-about-footer__description">{description}</p>
          </div>

          <nav className="adam-clinic-about-footer__col" aria-label={productsTitle}>
            <p className="adam-clinic-about-footer__heading">{productsTitle}</p>
            <ul className="adam-clinic-about-footer__list">
              {productLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <SiteNavLink href={normalizeSiteNavHref(item.href, "/")}>{item.label}</SiteNavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="adam-clinic-about-footer__col">
            <p className="adam-clinic-about-footer__heading">{inquiriesTitle}</p>
            <ul className="adam-clinic-about-footer__list adam-clinic-about-footer__list--plain">
              <li>
                <span>Phone: </span>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
              <li>
                <span>Email: </span>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            </ul>
          </div>

          <div className="adam-clinic-about-footer__col">
            <p className="adam-clinic-about-footer__heading">{headquartersTitle}</p>
            <p className="adam-clinic-about-footer__location">
              <span>Location: </span>
              {location}
            </p>
          </div>
        </div>

        <div className="adam-clinic-about-footer__bar">
          <p className="adam-clinic-about-footer__copyright">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}






