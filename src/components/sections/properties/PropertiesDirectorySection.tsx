"use client";

import Image from "next/image";

import { useMemo, useState } from "react";
import { Heart, Share2 } from "lucide-react";
import StaynexPropertySpecIcon from "@/components/icons/StaynexPropertySpecIcon";
import type { z } from "zod";
import type { propertiesDirectoryDataSchema } from "@/schemas/sections";
import { theaPropertiesDirectoryDefaults } from "@/data/staynex-properties-sections";
import {
  STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS,
  normalizeStaynexPropertySpecIcon,
} from "@/data/staynex-property-spec-icon-options";
import { getPropertyDetailHref } from "@/lib/property-utils";
import { sharePageContent } from "@/lib/share-page";

type Content = z.infer<typeof propertiesDirectoryDataSchema>;
type PropertyItem = Content["properties"][number];

const BEDROOM_OPTIONS = [1, 2, 3, 4, 5] as const;
const LISTING_SPEC_ICON_SIZE = 14;
const LISTING_SPEC_ICON_STROKE = 1.75;
const LISTING_ACTION_ICON_SIZE = 16;
const LISTING_FAVORITE_ICON_SIZE = 18;

const LEGACY_BREADCRUMB_LABELS: Record<string, string> = {
  HOME: "Home",
  PROPERTIES: "Properties",
};

function resolveBreadcrumbLabel(value: string | undefined, fallback: string) {
  const label = value?.trim() || fallback;
  return LEGACY_BREADCRUMB_LABELS[label] ?? label;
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
  const breadcrumbHomeLabel = resolveBreadcrumbLabel(
    content.breadcrumbHomeLabel,
    defaults.breadcrumbHomeLabel,
  );
  const breadcrumbHomeHref = content.breadcrumbHomeHref?.trim() || defaults.breadcrumbHomeHref;
  const breadcrumbCurrentLabel = resolveBreadcrumbLabel(
    content.breadcrumbCurrentLabel,
    defaults.breadcrumbCurrentLabel,
  );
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
  const locationIcon = normalizeStaynexPropertySpecIcon(
    content.locationIcon ?? defaults.locationIcon,
    STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.location,
  );
  const bedsIcon = normalizeStaynexPropertySpecIcon(
    content.bedsIcon ?? defaults.bedsIcon,
    STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.beds,
  );
  const bathsIcon = normalizeStaynexPropertySpecIcon(
    content.bathsIcon ?? defaults.bathsIcon,
    STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.baths,
  );
  const areaIcon = normalizeStaynexPropertySpecIcon(
    content.areaIcon ?? defaults.areaIcon,
    STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.area,
  );
  const parkingIcon = normalizeStaynexPropertySpecIcon(
    content.parkingIcon ?? defaults.parkingIcon,
    STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.parking,
  );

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

  async function shareProperty(
    property: PropertyItem,
    detailHref: string,
    button: HTMLButtonElement,
  ) {
    const result = await sharePageContent({
      title: property.name,
      text: `${property.name} — ${property.location} · ${property.price}`,
      url: detailHref,
    });

    if (result === "copied") {
      const previousLabel = button.getAttribute("aria-label");
      button.setAttribute("aria-label", "Link copied to clipboard");
      window.setTimeout(() => {
        if (previousLabel) button.setAttribute("aria-label", previousLabel);
      }, 2000);
    }
  }

  function renderPropertyCard(property: PropertyItem, index: number) {
    const fallback = defaults.properties[index % defaults.properties.length];
    const image = property.image?.trim() || fallback.image;
    const imageAlt = [property.name?.trim(), property.location?.trim()].filter(Boolean).join(" in ") || "Staynex Real Estate property";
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
              suppressHydrationWarning
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(key);
              }}
            >
              <Heart
                size={LISTING_FAVORITE_ICON_SIZE}
                strokeWidth={LISTING_SPEC_ICON_STROKE}
                fill={favorites.has(key) ? "currentColor" : "none"}
                aria-hidden="true"
              />
            </button>
            <Image
              className="staynex-listings__image"
              src={image}
              alt={imageAlt}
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
                suppressHydrationWarning
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  void shareProperty(property, detailHref, event.currentTarget);
                }}
              >
                <Share2
                  size={LISTING_ACTION_ICON_SIZE}
                  strokeWidth={LISTING_SPEC_ICON_STROKE}
                  aria-hidden="true"
                />
              </button>
            </div>
            <p className="staynex-listings__location">
              <StaynexPropertySpecIcon
                name={locationIcon}
                className="staynex-listings__location-icon"
                size={LISTING_SPEC_ICON_SIZE}
                strokeWidth={LISTING_SPEC_ICON_STROKE}
                fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.location}
              />
              <span>{property.location}</span>
            </p>
            <h2 className="staynex-listings__name">{property.name}</h2>
            <ul className="staynex-listings__specs">
              <li>
                <StaynexPropertySpecIcon
                  name={bedsIcon}
                  className="staynex-listings__spec-icon"
                  size={LISTING_SPEC_ICON_SIZE}
                  strokeWidth={LISTING_SPEC_ICON_STROKE}
                  fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.beds}
                />
                <span>{property.beds} Beds</span>
              </li>
              <li>
                <StaynexPropertySpecIcon
                  name={bathsIcon}
                  className="staynex-listings__spec-icon"
                  size={LISTING_SPEC_ICON_SIZE}
                  strokeWidth={LISTING_SPEC_ICON_STROKE}
                  fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.baths}
                />
                <span>{property.baths} Baths</span>
              </li>
              <li>
                <StaynexPropertySpecIcon
                  name={areaIcon}
                  className="staynex-listings__spec-icon"
                  size={LISTING_SPEC_ICON_SIZE}
                  strokeWidth={LISTING_SPEC_ICON_STROKE}
                  fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.area}
                />
                <span>{formatSqft(property.sqft)}</span>
              </li>
              {parking > 0 ? (
                <li>
                  <StaynexPropertySpecIcon
                    name={parkingIcon}
                    className="staynex-listings__spec-icon"
                    size={LISTING_SPEC_ICON_SIZE}
                    strokeWidth={LISTING_SPEC_ICON_STROKE}
                    fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.parking}
                  />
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
        <button
          type="button"
          className="staynex-listings__clear"
          onClick={clearFilters}
          suppressHydrationWarning
        >
          {clearAllLabel}
        </button>
      </div>

      <div className="staynex-listings__filter-group">
        <label className="staynex-listings__filter-label" htmlFor="staynex-location-filter">
          {locationLabel}
        </label>
        <div className="staynex-listings__input-wrap">
          <StaynexPropertySpecIcon
            name={locationIcon}
            className="staynex-listings__input-icon"
            size={16}
            strokeWidth={LISTING_SPEC_ICON_STROKE}
            fallback={STAYNEX_PROPERTY_LISTINGS_ICON_DEFAULTS.location}
          />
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
                suppressHydrationWarning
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
          suppressHydrationWarning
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
                  suppressHydrationWarning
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
                      suppressHydrationWarning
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
                  suppressHydrationWarning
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
