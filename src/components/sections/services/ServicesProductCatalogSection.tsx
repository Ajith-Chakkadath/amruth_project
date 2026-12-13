"use client";

import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import { useState } from "react";
import type { servicesProductCatalogDataSchema } from "@/schemas/sections";
import { adamClinicServicesProductCatalogDefaults } from "@/data/adam-clinic-services-sections";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";
import { serviceIllustrationAlt } from "@/lib/image-alt";

type Content = z.infer<typeof servicesProductCatalogDataSchema>;
type Product = Content["products"][number];

const SAFE_FILTER_ID = /^[a-z0-9_-]+$/;

function normalizeFilterId(id: string) {
  const normalized = id.trim().toLowerCase();
  return SAFE_FILTER_ID.test(normalized) ? normalized : "all";
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function resolveProduct(product: Product, index: number) {
  const fallback = adamClinicServicesProductCatalogDefaults.products[index];
  const buttonLabel =
    product.buttonLabel?.trim() || fallback?.buttonLabel || "Book Appointment";
  const buttonHref =
    product.buttonHref?.trim() ||
    product.href?.trim() ||
    fallback?.buttonHref ||
    "/contact?apply=1";

  return {
    icon: product.icon?.trim() || fallback?.icon || "stethoscope",
    title: product.title?.trim() || fallback?.title || "Service",
    description:
      product.description?.trim() ||
      product.category?.trim() ||
      fallback?.description ||
      "",
    filterId: product.filterId || fallback?.filterId || "all",
    image: product.image?.trim() || fallback?.image || "",
    buttonLabel,
    buttonHref,
  };
}

export default function ServicesProductCatalogSection({ content }: { content: Content }) {
  const title = content.title?.trim();
  const description = content.description?.trim();
  const filters =
    content.filters?.length > 0
      ? content.filters
      : adamClinicServicesProductCatalogDefaults.filters;
  const products =
    content.products?.length > 0
      ? content.products
      : adamClinicServicesProductCatalogDefaults.products;

  const defaultFilterId =
    normalizeFilterId(filters.find((f) => normalizeFilterId(f.id) === "all")?.id ?? filters[0]?.id ?? "all");
  const [activeFilterId, setActiveFilterId] = useState(defaultFilterId);

  function renderFilter(filter: (typeof filters)[number], index: number) {
    const filterId = normalizeFilterId(filter.id);
    const selected = activeFilterId === filterId;
    return (
        <button
          key={filterId}
          type="button"
          role="tab"
          id={`adam-clinic-catalog-filter-${filterId}`}
          aria-selected={selected}
          aria-controls="adam-clinic-services-catalog-grid"
          tabIndex={selected ? 0 : -1}
          className="adam-clinic-services-catalog__filter-wrap adam-clinic-services-catalog__filter"
          onClick={() => setActiveFilterId(filterId)}
          onKeyDown={(event) => {
            if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(event.key)) {
              return;
            }
            event.preventDefault();
            const nextIndex =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? filters.length - 1
                  : (index + (event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1) + filters.length) %
                    filters.length;
            const nextId = normalizeFilterId(filters[nextIndex].id);
            setActiveFilterId(nextId);
            document.getElementById(`adam-clinic-catalog-filter-${nextId}`)?.focus();
          }}
        >
          {filter.label}
        </button>
    );
  }

  return (
    <section className="adam-clinic-services-catalog adam-clinic-services-catalog--medical">
      <div className="adam-clinic-services-catalog__filter-bar">
        <div className="adam-clinic-services-catalog__filter-bar-inner">
          <div className="adam-clinic-services-catalog__filters" role="tablist" aria-label="Service categories">
            {filters.map((filter, index) => renderFilter(filter, index))}
          </div>
        </div>
      </div>

      <div className="adam-clinic-services-catalog__shell">
        {title || description ? (
          <header className="adam-clinic-services-catalog__header">
            {title ? <h2 className="adam-clinic-services-catalog__title">{title}</h2> : null}
            {description ? (
              <p className="adam-clinic-services-catalog__description">{description}</p>
            ) : null}
          </header>
        ) : null}

        <div
          id="adam-clinic-services-catalog-grid"
          className="adam-clinic-services-catalog__grid"
          role="tabpanel"
          aria-labelledby={`adam-clinic-catalog-filter-${activeFilterId}`}
        >
          {products.map((product, index) => {
            const resolved = resolveProduct(product, index);
            const filterId = normalizeFilterId(resolved.filterId);

            return (
              <article
                key={`${resolved.title}-${index}`}
                className="adam-clinic-services-catalog__card"
                data-filter-id={filterId}
                hidden={activeFilterId !== "all" && filterId !== activeFilterId}
              >
                <div className="adam-clinic-services-catalog__media">
                  {resolved.image ? (
                    <MarketingImage
                      className="adam-clinic-services-catalog__image"
                      src={resolved.image}
                      alt={serviceIllustrationAlt(resolved.title)}
                      width={400}
                      height={240}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="adam-clinic-services-catalog__image-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="adam-clinic-services-catalog__body">
                  <span className="adam-clinic-services-catalog__icon-wrap" aria-hidden="true">
                    <ServicesCapabilityIcon
                      name={resolved.icon}
                      className="adam-clinic-services-catalog__icon"
                    />
                  </span>
                  <h3 className="adam-clinic-services-catalog__product-title">{resolved.title}</h3>
                  <p className="adam-clinic-services-catalog__product-text">{resolved.description}</p>
                  <a className="adam-clinic-services-catalog__book" href={resolved.buttonHref}>
                    {resolved.buttonLabel}
                    <CalendarIcon className="adam-clinic-services-catalog__book-icon" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

