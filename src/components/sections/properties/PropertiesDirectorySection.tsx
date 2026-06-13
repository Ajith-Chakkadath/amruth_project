"use client";

import { useMemo, useState } from "react";
import type { z } from "zod";
import type { propertiesDirectoryDataSchema } from "@/schemas/sections";
import { theaPropertiesDirectoryDefaults } from "@/data/thea-properties-sections";
import { getPropertyDetailHref } from "@/lib/property-utils";

type Content = z.infer<typeof propertiesDirectoryDataSchema>;
type PropertyItem = Content["properties"][number];

const BEDROOM_OPTIONS = [1, 2, 3, 4, 5] as const;

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.5a5 5 0 0 0-5 5c0 3.75 5 9.5 5 9.5s5-5.75 5-9.5a5 5 0 0 0-5-5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="7.5" r="1.6" fill="currentColor" />
    </svg>
  );
}

function BedIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 14V9.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 14v1.5M17 14v1.5M5 7.5V6M15 7.5V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BathIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 11h12v2.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V11Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M7 8.5V6.5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function AreaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 10 4l6 12H4Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function ParkingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4 15V5.5A1.5 1.5 0 0 1 5.5 4H12a3 3 0 0 1 0 6H7v5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 5h14M5 10h10M8 15h4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="6" cy="5" r="1.5" fill="currentColor" />
      <circle cx="12" cy="10" r="1.5" fill="currentColor" />
      <circle cx="10" cy="15" r="1.5" fill="currentColor" />
    </svg>
  );
}

function HeartIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"} aria-hidden="true">
      <path
        d="M10 16.5S3.5 12 3.5 7.8A3.3 3.3 0 0 1 10 5.5a3.3 3.3 0 0 1 6.5 2.3C16.5 12 10 16.5 10 16.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShareIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M14 4.5 16.5 7 14 9.5M4 10h12.5M6 15.5 3.5 13 6 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function parsePriceValue(price: string, fallback?: number) {
  if (typeof fallback === "number" && fallback > 0) return fallback;
  const digits = price.replace(/[^0-9.]/g, "");
  const parsed = Number(digits);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatSqft(value: number) {
  return `${value.toLocaleString()} sq ft`;
}

function buildPagination(current: number, total: number): Array<number | "ellipsis"> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  if (current > 3) pages.push("ellipsis");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (current < total - 2) pages.push("ellipsis");
  pages.push(total);
  return pages;
}

type FilterState = {
  location: string;
  priceMin: string;
  priceMax: string;
  propertyTypes: Set<string>;
  minBeds: number | null;
};

const EMPTY_FILTERS: FilterState = {
  location: "",
  priceMin: "",
  priceMax: "",
  propertyTypes: new Set(["all"]),
  minBeds: null,
};

export default function PropertiesDirectorySection({ content }: { content: Content }) {
  const defaults = theaPropertiesDirectoryDefaults;
  const title = content.title?.trim() || defaults.title;
  const description = content.description?.trim() || defaults.description;
  const breadcrumbHomeLabel = content.breadcrumbHomeLabel?.trim() || defaults.breadcrumbHomeLabel;
  const breadcrumbHomeHref = content.breadcrumbHomeHref?.trim() || defaults.breadcrumbHomeHref;
  const breadcrumbCurrentLabel =
    content.breadcrumbCurrentLabel?.trim() || defaults.breadcrumbCurrentLabel;
  const resultsPrefix = content.resultsPrefix?.trim() || defaults.resultsPrefix;
  const resultsOfLabel = content.resultsOfLabel?.trim() || defaults.resultsOfLabel;
  const resultsSuffix = content.resultsSuffix?.trim() || defaults.resultsSuffix;
  const catalogTotalCount = content.catalogTotalCount ?? defaults.catalogTotalCount;
  const sortOptions =
    content.sortOptions?.length > 0 ? content.sortOptions : defaults.sortOptions;
  const propertyTypes =
    content.propertyTypes?.length > 0 ? content.propertyTypes : defaults.propertyTypes;
  const properties =
    content.properties?.length > 0 ? content.properties : defaults.properties;
  const perPage = content.perPage ?? defaults.perPage;

  const filtersTitle = content.filtersTitle?.trim() || defaults.filtersTitle;
  const clearAllLabel = content.clearAllLabel?.trim() || defaults.clearAllLabel;
  const locationLabel = content.locationLabel?.trim() || defaults.locationLabel;
  const locationPlaceholder = content.locationPlaceholder?.trim() || defaults.locationPlaceholder;
  const priceRangeLabel = content.priceRangeLabel?.trim() || defaults.priceRangeLabel;
  const priceMinPlaceholder = content.priceMinPlaceholder?.trim() || defaults.priceMinPlaceholder;
  const priceMaxPlaceholder = content.priceMaxPlaceholder?.trim() || defaults.priceMaxPlaceholder;
  const propertyTypeLabel = content.propertyTypeLabel?.trim() || defaults.propertyTypeLabel;
  const bedroomsLabel = content.bedroomsLabel?.trim() || defaults.bedroomsLabel;

  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sortBy, setSortBy] = useState(sortOptions[0]?.id ?? "newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProperties = useMemo(() => {
    const locationQuery = filters.location.trim().toLowerCase();
    const minPrice = filters.priceMin.trim() ? Number(filters.priceMin.replace(/[^0-9.]/g, "")) : null;
    const maxPrice = filters.priceMax.trim() ? Number(filters.priceMax.replace(/[^0-9.]/g, "")) : null;
    const activeTypes = filters.propertyTypes;
    const allTypesSelected = activeTypes.has("all") || activeTypes.size === 0;

    const list = properties.filter((property) => {
      const priceValue = parsePriceValue(property.price, property.priceValue);

      if (locationQuery) {
        const haystack = `${property.name} ${property.location}`.toLowerCase();
        if (!haystack.includes(locationQuery)) return false;
      }

      if (minPrice !== null && Number.isFinite(minPrice) && priceValue < minPrice) return false;
      if (maxPrice !== null && Number.isFinite(maxPrice) && priceValue > maxPrice) return false;

      if (!allTypesSelected && !activeTypes.has(property.propertyType)) return false;

      if (filters.minBeds !== null && property.beds < filters.minBeds) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort(
        (a, b) =>
          parsePriceValue(a.price, a.priceValue) - parsePriceValue(b.price, b.priceValue),
      );
    } else if (sortBy === "price-desc") {
      sorted.sort(
        (a, b) =>
          parsePriceValue(b.price, b.priceValue) - parsePriceValue(a.price, a.priceValue),
      );
    } else {
      sorted.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
    }

    return sorted;
  }, [properties, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * perPage;
  const visibleProperties = filteredProperties.slice(pageStart, pageStart + perPage);
  const showingCount = Math.min(pageStart + visibleProperties.length, filteredProperties.length);
  const totalResultsDisplay = Math.max(catalogTotalCount, filteredProperties.length);
  const paginationItems = buildPagination(safePage, totalPages);

  function resetPage() {
    setCurrentPage(1);
  }

  function clearFilters() {
    setFilters(EMPTY_FILTERS);
    resetPage();
  }

  function togglePropertyType(typeId: string) {
    setFilters((prev) => {
      const nextTypes = new Set(prev.propertyTypes);
      if (typeId === "all") {
        return { ...prev, propertyTypes: new Set(["all"]) };
      }
      nextTypes.delete("all");
      if (nextTypes.has(typeId)) {
        nextTypes.delete(typeId);
      } else {
        nextTypes.add(typeId);
      }
      if (nextTypes.size === 0) nextTypes.add("all");
      return { ...prev, propertyTypes: nextTypes };
    });
    resetPage();
  }

  function toggleFavorite(key: string) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function renderPropertyCard(property: PropertyItem, index: number) {
    const fallback = defaults.properties[index % defaults.properties.length];
    const image = property.image?.trim() || fallback.image;
    const key = `${property.name}-${index}`;
    const detailHref = getPropertyDetailHref(property);
    const parking = property.parking ?? fallback.parking ?? 0;

    return (
      <article key={key} className="staynex-listings__card">
        <a className="staynex-listings__card-link" href={detailHref}>
          <div className="staynex-listings__media">
            <div className="staynex-listings__badges">
              {property.badges.map((badge, badgeIndex) => (
                <span
                  key={`${badge.label}-${badgeIndex}`}
                  className={`staynex-listings__badge staynex-listings__badge--${badge.variant}`}
                >
                  {badge.label}
                </span>
              ))}
            </div>
            <button
              type="button"
              className={`staynex-listings__favorite${favorites.has(key) ? " is-active" : ""}`}
              aria-label={favorites.has(key) ? "Remove from favorites" : "Add to favorites"}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(key);
              }}
            >
              <HeartIcon filled={favorites.has(key)} />
            </button>
            <img
              className="staynex-listings__image"
              src={image}
              alt=""
              width={640}
              height={420}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="staynex-listings__body">
            <div className="staynex-listings__price-row">
              <p className="staynex-listings__price">{property.price}</p>
              <button
                type="button"
                className="staynex-listings__share"
                aria-label="Share property"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                }}
              >
                <ShareIcon />
              </button>
            </div>
            <p className="staynex-listings__location">
              <LocationIcon className="staynex-listings__location-icon" />
              <span>{property.location}</span>
            </p>
            <h2 className="staynex-listings__name">{property.name}</h2>
            <ul className="staynex-listings__specs">
              <li>
                <BedIcon className="staynex-listings__spec-icon" />
                <span>{property.beds} Beds</span>
              </li>
              <li>
                <BathIcon className="staynex-listings__spec-icon" />
                <span>{property.baths} Baths</span>
              </li>
              <li>
                <AreaIcon className="staynex-listings__spec-icon" />
                <span>{formatSqft(property.sqft)}</span>
              </li>
              {parking > 0 ? (
                <li>
                  <ParkingIcon className="staynex-listings__spec-icon" />
                  <span>{parking} Parking</span>
                </li>
              ) : null}
            </ul>
          </div>
        </a>
      </article>
    );
  }

  const filtersPanel = (
    <aside className="staynex-listings__filters">
      <div className="staynex-listings__filters-head">
        <p className="staynex-listings__filters-title">
          <FilterIcon className="staynex-listings__filters-icon" />
          {filtersTitle}
        </p>
        <button type="button" className="staynex-listings__clear" onClick={clearFilters}>
          {clearAllLabel}
        </button>
      </div>

      <div className="staynex-listings__filter-group">
        <label className="staynex-listings__filter-label" htmlFor="staynex-location-filter">
          {locationLabel}
        </label>
        <div className="staynex-listings__input-wrap">
          <LocationIcon className="staynex-listings__input-icon" />
          <input
            id="staynex-location-filter"
            type="search"
            className="staynex-listings__input"
            placeholder={locationPlaceholder}
            value={filters.location}
            suppressHydrationWarning
            onChange={(event) => {
              setFilters((prev) => ({ ...prev, location: event.target.value }));
              resetPage();
            }}
          />
        </div>
      </div>

      <div className="staynex-listings__filter-group">
        <p className="staynex-listings__filter-label">{priceRangeLabel}</p>
        <div className="staynex-listings__price-range">
          <input
            type="text"
            className="staynex-listings__input staynex-listings__input--compact"
            placeholder={priceMinPlaceholder}
            value={filters.priceMin}
            suppressHydrationWarning
            onChange={(event) => {
              setFilters((prev) => ({ ...prev, priceMin: event.target.value }));
              resetPage();
            }}
          />
          <span className="staynex-listings__price-dash" aria-hidden="true">
            —
          </span>
          <input
            type="text"
            className="staynex-listings__input staynex-listings__input--compact"
            placeholder={priceMaxPlaceholder}
            value={filters.priceMax}
            suppressHydrationWarning
            onChange={(event) => {
              setFilters((prev) => ({ ...prev, priceMax: event.target.value }));
              resetPage();
            }}
          />
        </div>
      </div>

      <div className="staynex-listings__filter-group">
        <p className="staynex-listings__filter-label">{propertyTypeLabel}</p>
        <ul className="staynex-listings__checkboxes">
          {propertyTypes.map((type) => {
            const checked =
              type.id === "all"
                ? filters.propertyTypes.has("all")
                : filters.propertyTypes.has(type.id);
            return (
              <li key={type.id}>
                <label className="staynex-listings__checkbox">
                  <input
                    type="checkbox"
                    checked={checked}
                    suppressHydrationWarning
                    onChange={() => togglePropertyType(type.id)}
                  />
                  <span>{type.label}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="staynex-listings__filter-group">
        <p className="staynex-listings__filter-label">{bedroomsLabel}</p>
        <div className="staynex-listings__beds" role="group" aria-label={bedroomsLabel}>
          {BEDROOM_OPTIONS.map((beds) => {
            const isActive = filters.minBeds === beds;
            return (
              <button
                key={beds}
                type="button"
                className={`staynex-listings__bed-btn${isActive ? " is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => {
                  setFilters((prev) => ({
                    ...prev,
                    minBeds: prev.minBeds === beds ? null : beds,
                  }));
                  resetPage();
                }}
              >
                {beds}+
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );

  return (
    <section className="staynex-listings">
      <div className="staynex-listings__shell">
        <nav className="staynex-listings__breadcrumb" aria-label="Breadcrumb">
          <a href={breadcrumbHomeHref}>{breadcrumbHomeLabel}</a>
          <span aria-hidden="true">&gt;</span>
          <span>{breadcrumbCurrentLabel}</span>
        </nav>

        <header className="staynex-listings__header">
          <div className="staynex-listings__heading">
            <h1 className="staynex-listings__title">{title}</h1>
            <p className="staynex-listings__description">{description}</p>
          </div>
          <div className="staynex-listings__toolbar">
            <p className="staynex-listings__results">
              {resultsPrefix} {showingCount} {resultsOfLabel} {totalResultsDisplay} {resultsSuffix}
            </p>
            <label className="staynex-listings__sort">
              {/* <span className="sr-only">Sort listings</span> */}
              <select
                value={sortBy}
                suppressHydrationWarning
                onChange={(event) => {
                  setSortBy(event.target.value);
                  resetPage();
                }}
              >
                {sortOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronIcon className="staynex-listings__sort-chevron" />
            </label>
          </div>
        </header>

        <button
          type="button"
          className="staynex-listings__mobile-filters-btn"
          aria-expanded={mobileFiltersOpen}
          onClick={() => setMobileFiltersOpen((open) => !open)}
        >
          <FilterIcon />
          {filtersTitle}
        </button>

        <div className="staynex-listings__layout">
          <div
            className={`staynex-listings__filters-wrap${mobileFiltersOpen ? " is-open" : ""}`}
          >
            {filtersPanel}
          </div>

          <div className="staynex-listings__main">
            {visibleProperties.length > 0 ? (
              <div className="staynex-listings__grid">
                {visibleProperties.map((property, index) =>
                  renderPropertyCard(property, pageStart + index),
                )}
              </div>
            ) : (
              <p className="staynex-listings__empty">
                No properties match your filters. Try adjusting your search criteria.
              </p>
            )}

            {totalPages > 1 ? (
              <nav className="staynex-listings__pagination" aria-label="Property listings pages">
                <button
                  type="button"
                  className="staynex-listings__page-btn"
                  aria-label="Previous page"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                >
                  ‹
                </button>
                {paginationItems.map((item, index) =>
                  item === "ellipsis" ? (
                    <span key={`ellipsis-${index}`} className="staynex-listings__page-ellipsis">
                      …
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      className={`staynex-listings__page-btn${safePage === item ? " is-active" : ""}`}
                      aria-current={safePage === item ? "page" : undefined}
                      onClick={() => setCurrentPage(item)}
                    >
                      {item}
                    </button>
                  ),
                )}
                <button
                  type="button"
                  className="staynex-listings__page-btn"
                  aria-label="Next page"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                >
                  ›
                </button>
              </nav>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
