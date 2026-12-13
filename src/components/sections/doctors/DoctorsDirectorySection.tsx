"use client";
import MarketingImage from "@/components/sections/MarketingImage";

import { useEffect, useMemo, useState } from "react";
import type { z } from "zod";
import type { doctorsDirectoryDataSchema } from "@/schemas/sections";
import { adamClinicDoctorsDirectoryDefaults } from "@/data/adam-clinic-doctors-sections";
import { doctorMatchesSpecialtyFilter } from "@/lib/doctors-directory-filters";
import { doctorPortraitAlt } from "@/lib/image-alt";

type Content = z.infer<typeof doctorsDirectoryDataSchema>;

const DOCTOR_IMAGES = [
  "/home/clinic-specialists/doctor-1.svg",
  "/home/clinic-specialists/doctor-2.svg",
  "/home/clinic-specialists/doctor-3.svg",
  "/home/clinic-specialists/doctor-4.svg",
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
  const title = content.title?.trim() || adamClinicDoctorsDirectoryDefaults.title;
  const description =
    content.description?.trim() || adamClinicDoctorsDirectoryDefaults.description;
  const searchPlaceholder =
    content.searchPlaceholder?.trim() || adamClinicDoctorsDirectoryDefaults.searchPlaceholder;
  const viewProfileLabel =
    content.viewProfileLabel?.trim() || adamClinicDoctorsDirectoryDefaults.viewProfileLabel;
  const loadMoreLabel =
    content.loadMoreLabel?.trim() || adamClinicDoctorsDirectoryDefaults.loadMoreLabel;
  const initialVisibleCount =
    content.initialVisibleCount ?? adamClinicDoctorsDirectoryDefaults.initialVisibleCount;
  const loadMoreStep = content.loadMoreStep ?? adamClinicDoctorsDirectoryDefaults.loadMoreStep;
  const filters =
    content.filters?.length > 0 ? content.filters : adamClinicDoctorsDirectoryDefaults.filters;
  const doctors =
    content.doctors?.length > 0 ? content.doctors : adamClinicDoctorsDirectoryDefaults.doctors;

  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedDoctor, setSelectedDoctor] = useState("all");
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const doctorsBySpecialty = useMemo(() => {
    return doctors.filter((doctor) =>
      doctorMatchesSpecialtyFilter(doctor, activeFilter, filters),
    );
  }, [doctors, activeFilter, filters]);

  useEffect(() => {
    if (selectedDoctor === "all") return;
    const stillVisible = doctorsBySpecialty.some((doctor) => doctor.name === selectedDoctor);
    if (!stillVisible) setSelectedDoctor("all");
  }, [doctorsBySpecialty, selectedDoctor]);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctorsBySpecialty.filter((doctor) => {
      if (selectedDoctor !== "all" && doctor.name !== selectedDoctor) return false;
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
  }, [doctorsBySpecialty, query, selectedDoctor]);

  const visibleDoctors = filteredDoctors.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredDoctors.length;
  const visibleDoctorCount = visibleDoctors.length;
  const totalDoctorCount = filteredDoctors.length;
  const activeFilterLabel =
    filters.find((filter) => filter.id === activeFilter)?.label ?? "All Specialties";

  function handleFilterChange(filterId: string) {
    setActiveFilter(filterId);
    setSelectedDoctor("all");
    setVisibleCount(initialVisibleCount);
  }

  function handleDoctorChange(doctorName: string) {
    setSelectedDoctor(doctorName);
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

          <div className="adam-doctors__filters">
            <button
              type="button"
              className={`adam-doctors__filter adam-doctors__filter--primary${activeFilter === "all" ? " is-active" : ""}`}
              aria-pressed={activeFilter === "all"}
              onClick={() => handleFilterChange("all")}
            >
              All Specialties
            </button>

            <label className="adam-doctors__filter-select-wrap">
              <span className="sr-only">Filter by specialty</span>
              <select
                className={`adam-doctors__filter-select adam-doctors__filter-select--specialty${activeFilter !== "all" ? " is-active" : ""}`}
                value={activeFilter === "all" ? "" : activeFilter}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value) handleFilterChange(value);
                }}
              >
                <option value="" disabled hidden>
                  Select specialty
                </option>
                {filters
                  .filter((filter) => filter.id !== "all")
                  .map((filter) => (
                    <option key={filter.id} value={filter.id}>
                      {filter.label}
                    </option>
                  ))}
              </select>
              <ChevronIcon className="adam-doctors__filter-chevron" />
            </label>

            <label className="adam-doctors__filter-select-wrap">
              <span className="sr-only">Filter by doctor</span>
              <select
                className={`adam-doctors__filter-select adam-doctors__filter-select--doctor${selectedDoctor !== "all" ? " is-active" : ""}`}
                value={selectedDoctor}
                onChange={(e) => handleDoctorChange(e.target.value)}
                disabled={doctorsBySpecialty.length === 0}
              >
                <option value="all">All Doctors</option>
                {doctorsBySpecialty.map((doctor) => (
                  <option key={doctor.name} value={doctor.name}>
                    {doctor.name}
                  </option>
                ))}
              </select>
              <ChevronIcon className="adam-doctors__filter-chevron" />
            </label>
          </div>
        </div>

        <p className="adam-doctors__results" aria-live="polite">
          {totalDoctorCount === 0
            ? "No doctors match your filters."
            : canLoadMore
              ? `Showing ${visibleDoctorCount} of ${totalDoctorCount} doctor${totalDoctorCount === 1 ? "" : "s"}${activeFilter !== "all" ? ` in ${activeFilterLabel}` : ""}${selectedDoctor !== "all" ? `: ${selectedDoctor}` : ""}.`
              : `Showing ${visibleDoctorCount} doctor${visibleDoctorCount === 1 ? "" : "s"}${activeFilter !== "all" ? ` in ${activeFilterLabel}` : ""}${selectedDoctor !== "all" ? `: ${selectedDoctor}` : ""}.`}
        </p>

        {visibleDoctors.length > 0 ? (
          <div className="adam-doctors__grid">
            {visibleDoctors.map((doctor, index) => {
              const fallback = adamClinicDoctorsDirectoryDefaults.doctors[index];
              const image =
                doctor.image?.trim() ||
                fallback?.image ||
                DOCTOR_IMAGES[index % DOCTOR_IMAGES.length];
              const profileHref = doctor.profileHref?.trim() || "/contact";
              const rating = doctor.rating?.trim() || fallback?.rating || "4.9";

              return (
                <article key={`${doctor.name}-${index}`} className="adam-doctors__card">
                  <div className="adam-doctors__media">
                    <MarketingImage
                      className="adam-doctors__image"
                      src={image}
                      alt={doctorPortraitAlt(doctor.name, doctor.specialtyLabel)}
                      width={320}
                      height={280}
                      loading={index === 0 ? "eager" : "lazy"}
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


