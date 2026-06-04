"use client";

import { useMemo, useState } from "react";
import type { z } from "zod";
import type { doctorsDirectoryDataSchema } from "@/schemas/sections";
import { theaDoctorsDirectoryDefaults } from "@/data/thea-doctors-sections";

type Content = z.infer<typeof doctorsDirectoryDataSchema>;

const DOCTOR_IMAGES = [
  "/home/specialists/doctor-1.svg",
  "/home/specialists/doctor-2.svg",
  "/home/specialists/doctor-3.svg",
  "/home/specialists/doctor-4.svg",
];

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 16l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LocationIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6-4.35-6-9a6 6 0 1 1 12 0c0 4.65-6 9-6 9z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.26 6.74.58-5.1 4.42 1.54 6.58L12 17.77l-6.08 3.07 1.54-6.58-5.1-4.42 6.74-.58L12 2z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LoadMoreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12a8 8 0 0 1 13.5-5.7M20 12a8 8 0 0 1-13.5 5.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M17 4.5V10h-5.5M7 19.5V14H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function DoctorsDirectorySection({ content }: { content: Content }) {
  const title = content.title?.trim() || theaDoctorsDirectoryDefaults.title;
  const description =
    content.description?.trim() || theaDoctorsDirectoryDefaults.description;
  const searchPlaceholder =
    content.searchPlaceholder?.trim() || theaDoctorsDirectoryDefaults.searchPlaceholder;
  const viewProfileLabel =
    content.viewProfileLabel?.trim() || theaDoctorsDirectoryDefaults.viewProfileLabel;
  const loadMoreLabel =
    content.loadMoreLabel?.trim() || theaDoctorsDirectoryDefaults.loadMoreLabel;
  const initialVisibleCount =
    content.initialVisibleCount ?? theaDoctorsDirectoryDefaults.initialVisibleCount;
  const loadMoreStep = content.loadMoreStep ?? theaDoctorsDirectoryDefaults.loadMoreStep;
  const filters =
    content.filters?.length > 0 ? content.filters : theaDoctorsDirectoryDefaults.filters;
  const doctors =
    content.doctors?.length > 0 ? content.doctors : theaDoctorsDirectoryDefaults.doctors;

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((doctor) => {
      const matchesFilter =
        activeFilter === "all" || doctor.specialtyFilterId === activeFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [
        doctor.name,
        doctor.specialtyLabel,
        doctor.credentials,
        doctor.location,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [doctors, query, activeFilter]);

  const visibleDoctors = filteredDoctors.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredDoctors.length;

  function handleFilterChange(filterId: string) {
    setActiveFilter(filterId);
    setVisibleCount(initialVisibleCount);
  }

  function handleSearchChange(value: string) {
    setQuery(value);
    setVisibleCount(initialVisibleCount);
  }

  return (
    <section className="adam-doctors">
      <div className="adam-doctors__shell">
        <header className="adam-doctors__header">
          <h1 className="adam-doctors__title">{title}</h1>
          <p className="adam-doctors__description">{description}</p>
        </header>

        <div className="adam-doctors__toolbar">
          <label className="adam-doctors__search">
            <SearchIcon className="adam-doctors__search-icon" />
            <span className="sr-only">Search doctors</span>
            <input
              type="search"
              className="adam-doctors__search-input"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </label>

          <div className="adam-doctors__filters" role="group" aria-label="Filter by specialty">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              const isPrimary = filter.id === "all";

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={
                    isPrimary
                      ? `adam-doctors__filter adam-doctors__filter--primary${isActive ? " is-active" : ""}`
                      : `adam-doctors__filter adam-doctors__filter--secondary${isActive ? " is-active" : ""}`
                  }
                  aria-pressed={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                >
                  {filter.label}
                  {!isPrimary ? <ChevronIcon className="adam-doctors__filter-chevron" /> : null}
                </button>
              );
            })}
          </div>
        </div>

        {visibleDoctors.length > 0 ? (
          <div className="adam-doctors__grid">
            {visibleDoctors.map((doctor, index) => {
              const fallback = theaDoctorsDirectoryDefaults.doctors[index];
              const image =
                doctor.image?.trim() ||
                fallback?.image ||
                DOCTOR_IMAGES[index % DOCTOR_IMAGES.length];
              const profileHref = doctor.profileHref?.trim() || "/contact";
              const rating = doctor.rating?.trim() || fallback?.rating || "4.9";

              return (
                <article key={`${doctor.name}-${index}`} className="adam-doctors__card">
                  <div className="adam-doctors__media">
                    <img
                      className="adam-doctors__image"
                      src={image}
                      alt=""
                      width={320}
                      height={280}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="adam-doctors__rating">
                      <StarIcon className="adam-doctors__rating-star" />
                      {rating}
                    </span>
                  </div>
                  <div className="adam-doctors__body">
                    <p className="adam-doctors__specialty">{doctor.specialtyLabel}</p>
                    <h2 className="adam-doctors__name">{doctor.name}</h2>
                    <p className="adam-doctors__credentials">{doctor.credentials}</p>
                    <p className="adam-doctors__location">
                      <LocationIcon className="adam-doctors__location-icon" />
                      {doctor.location}
                    </p>
                    <a className="adam-doctors__profile" href={profileHref}>
                      {viewProfileLabel}
                      <ArrowRightIcon className="adam-doctors__profile-icon" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="adam-doctors__empty">No doctors match your search. Try another specialty or name.</p>
        )}

        {canLoadMore ? (
          <div className="adam-doctors__load-more-wrap">
            <button
              type="button"
              className="adam-doctors__load-more"
              onClick={() => setVisibleCount((count) => count + loadMoreStep)}
            >
              <LoadMoreIcon className="adam-doctors__load-more-icon" />
              {loadMoreLabel}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
