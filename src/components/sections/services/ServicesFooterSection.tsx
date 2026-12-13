"use client";

import SiteNavLink from "@/components/layout/SiteNavLink";
import { useState, type FormEvent } from "react";
import type { z } from "zod";
import type { servicesFooterDataSchema } from "@/schemas/sections";
import { adamClinicServicesFooterDefaults } from "@/data/adam-clinic-services-sections";
import { normalizeSiteNavHref } from "@/lib/site-path";

type Content = z.infer<typeof servicesFooterDataSchema>;

export default function ServicesFooterSection({ content }: { content: Content }) {
  const brand = content.brand?.trim() || adamClinicServicesFooterDefaults.brand;
  const description = content.description?.trim() || adamClinicServicesFooterDefaults.description;
  const solutionsTitle =
    content.solutionsTitle?.trim() || adamClinicServicesFooterDefaults.solutionsTitle;
  const solutionLinks =
    content.solutionLinks?.length > 0
      ? content.solutionLinks
      : adamClinicServicesFooterDefaults.solutionLinks;
  const contactTitle = content.contactTitle?.trim() || adamClinicServicesFooterDefaults.contactTitle;
  const phone = content.phone?.trim() || adamClinicServicesFooterDefaults.phone;
  const email = content.email?.trim() || adamClinicServicesFooterDefaults.email;
  const location = content.location?.trim() || adamClinicServicesFooterDefaults.location;
  const newsletterTitle =
    content.newsletterTitle?.trim() || adamClinicServicesFooterDefaults.newsletterTitle;
  const emailPlaceholder =
    content.emailPlaceholder?.trim() || adamClinicServicesFooterDefaults.emailPlaceholder;
  const subscribeLabel =
    content.subscribeLabel?.trim() || adamClinicServicesFooterDefaults.subscribeLabel;
  const copyright = content.copyright?.trim() || adamClinicServicesFooterDefaults.copyright;

  const [submitted, setSubmitted] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = (form.elements.namedItem("newsletter-email") as HTMLInputElement)?.value;
    if (!email?.trim()) return;
    setSubmitted(true);
    form.reset();
  }

  return (
    <footer className="adam-clinic-services-footer" aria-label="Site footer">
      <div className="adam-clinic-services-footer__shell">
        <div className="adam-clinic-services-footer__grid">
          <div className="adam-clinic-services-footer__brand-col">
            <p className="adam-clinic-services-footer__brand">{brand}</p>
            <p className="adam-clinic-services-footer__description">{description}</p>
          </div>

          <nav className="adam-clinic-services-footer__col" aria-label={solutionsTitle}>
            <p className="adam-clinic-services-footer__heading">{solutionsTitle}</p>
            <ul className="adam-clinic-services-footer__list">
              {solutionLinks.map((item) => (
                <li key={`${item.label}-${item.href}`}>
                  <SiteNavLink href={normalizeSiteNavHref(item.href, "/")}>{item.label}</SiteNavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="adam-clinic-services-footer__col">
            <p className="adam-clinic-services-footer__heading">{contactTitle}</p>
            <ul className="adam-clinic-services-footer__list adam-clinic-services-footer__list--plain">
              <li>
                <span>Phone: </span>
                <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
              </li>
              <li>
                <span>Email: </span>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <span>Location: </span>
                {location}
              </li>
            </ul>
          </div>

          <div className="adam-clinic-services-footer__col adam-clinic-services-footer__col--newsletter">
            <p className="adam-clinic-services-footer__heading">{newsletterTitle}</p>
            <form className="adam-clinic-services-footer__newsletter" onSubmit={handleSubscribe}>
              <label className="adam-clinic-services-footer__newsletter-label" htmlFor="adam-clinic-services-newsletter-email">
                <span className="visually-hidden">Email address</span>
                <input
                  id="adam-clinic-services-newsletter-email"
                  type="email"
                  name="newsletter-email"
                  placeholder={emailPlaceholder}
                  autoComplete="email"
                  required
                  suppressHydrationWarning
                />
              </label>
              <button
                type="submit"
                className="adam-clinic-services-footer__subscribe"
                suppressHydrationWarning
              >
                {submitted ? "Subscribed" : subscribeLabel}
              </button>
            </form>
          </div>
        </div>

        <div className="adam-clinic-services-footer__bar">
          <p className="adam-clinic-services-footer__copyright">{copyright}</p>
        </div>
      </div>
    </footer>
  );
}






