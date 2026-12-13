import Image from "next/image";
import type { z } from "zod";
import type { servicesProductCatalogDataSchema } from "@/schemas/sections";
import { theaServicesProductCatalogDefaults } from "@/data/staynex-services-sections";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";

type Content = z.infer<typeof servicesProductCatalogDataSchema>;
type Product = Content["products"][number];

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
  const fallback = theaServicesProductCatalogDefaults.products[index];
  const buttonLabel =
    product.buttonLabel?.trim() || fallback?.buttonLabel || "Inquire Now";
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
      : theaServicesProductCatalogDefaults.filters;
  const products =
    content.products?.length > 0
      ? content.products
      : theaServicesProductCatalogDefaults.products;

  const defaultFilterId =
    filters.find((f) => f.id === "all")?.id ?? filters[0]?.id ?? "all";

  const filterCss = filters
    .filter((f) => f.id !== "all")
    .map(
      (f) =>
        `.staynex-site .staynex-services-catalog:has(#staynex-catalog-filter-${f.id}:checked) .staynex-services-catalog__card:not([data-filter-id="${f.id}"]) { display: none; }`,
    )
    .join("\n");

  function renderFilter(filter: (typeof filters)[number]) {
    return (
      <span key={filter.id} className="staynex-services-catalog__filter-wrap">
        <input
          type="radio"
          name="staynex-catalog-filter"
          id={`staynex-catalog-filter-${filter.id}`}
          className="staynex-services-catalog__filter-input"
          defaultChecked={filter.id === defaultFilterId}
          suppressHydrationWarning
        />
        <label
          htmlFor={`staynex-catalog-filter-${filter.id}`}
          className="staynex-services-catalog__filter"
          role="tab"
          suppressHydrationWarning
        >
          {filter.label}
        </label>
      </span>
    );
  }

  return (
    <section className="staynex-services-catalog staynex-services-catalog--property">
      {filterCss ? <style dangerouslySetInnerHTML={{ __html: filterCss }} /> : null}
      <div className="staynex-services-catalog__filter-bar">
        <div className="staynex-services-catalog__filter-bar-inner">
          <div className="staynex-services-catalog__filters" role="tablist" aria-label="Service categories">
            {filters.map((filter) => renderFilter(filter))}
          </div>
        </div>
      </div>

      <div className="staynex-services-catalog__shell">
        {title || description ? (
          <header className="staynex-services-catalog__header">
            {title ? <h2 className="staynex-services-catalog__title">{title}</h2> : null}
            {description ? (
              <p className="staynex-services-catalog__description">{description}</p>
            ) : null}
          </header>
        ) : null}

        <div className="staynex-services-catalog__grid">
          {products.map((product, index) => {
            const resolved = resolveProduct(product, index);
            const filterId = resolved.filterId === "all" ? "all" : resolved.filterId;

            return (
              <article
                key={`${resolved.title}-${index}`}
                className="staynex-services-catalog__card"
                data-filter-id={filterId}
              >
                <div className="staynex-services-catalog__media">
                  {resolved.image ? (
                    <Image
                      className="staynex-services-catalog__image"
                      src={resolved.image}
                      alt=""
                      width={400}
                      height={240}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="staynex-services-catalog__image-placeholder" aria-hidden="true" />
                  )}
                </div>
                <div className="staynex-services-catalog__body">
                  <span className="staynex-services-catalog__icon-wrap" aria-hidden="true">
                    <ServicesCapabilityIcon
                      name={resolved.icon}
                      className="staynex-services-catalog__icon"
                    />
                  </span>
                  <h3 className="staynex-services-catalog__product-title">{resolved.title}</h3>
                  <p className="staynex-services-catalog__product-text">{resolved.description}</p>
                  <a className="staynex-services-catalog__book" href={resolved.buttonHref}>
                    {resolved.buttonLabel}
                    <CalendarIcon className="staynex-services-catalog__book-icon" />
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
