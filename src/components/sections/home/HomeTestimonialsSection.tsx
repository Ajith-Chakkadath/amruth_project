import type { z } from "zod";
import type { homeTestimonialsDataSchema } from "@/schemas/sections";
import { adamClinicHomeTestimonialsDefaults } from "@/data/adam-clinic-home-sections";

type HomeTestimonialsContent = z.infer<typeof homeTestimonialsDataSchema>;

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="adam-testimonials__stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          width="18"
          height="18"
          aria-hidden="true"
          className={
            index < count ? "adam-testimonials__star" : "adam-testimonials__star adam-testimonials__star--empty"
          }
        >
          <path
            d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.5L10 14.26l-4.94 2.45.94-5.5-4-3.9 5.53-.8L10 1.5z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

export default function HomeTestimonialsSection({
  content,
  anchorId,
}: {
  content: HomeTestimonialsContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || adamClinicHomeTestimonialsDefaults.eyebrow;
  const title = content.title?.trim() || adamClinicHomeTestimonialsDefaults.title;
  const items =
    content.items && content.items.length > 0
      ? content.items
      : adamClinicHomeTestimonialsDefaults.items;

  return (
    <section className="adam-testimonials" id={anchorId ?? undefined}>
      <div className="adam-testimonials__shell">
        <header className="adam-testimonials__header">
          <p className="adam-testimonials__eyebrow">{eyebrow}</p>
          <h2 className="adam-testimonials__title">{title}</h2>
        </header>

        <div className="adam-testimonials__grid">
          {items.map((item, index) => {
            const rating = item.rating ?? 5;
            const role = item.role?.trim() || "Patient";

            return (
              <article key={`${item.name}-${index}`} className="adam-testimonials__card">
                <StarRating count={rating} />
                <blockquote className="adam-testimonials__quote">&ldquo;{item.quote}&rdquo;</blockquote>
                <footer className="adam-testimonials__author">
                  <span className="adam-testimonials__avatar" aria-hidden="true">
                    {getInitials(item.name)}
                  </span>
                  <div className="adam-testimonials__author-text">
                    <cite className="adam-testimonials__name">{item.name}</cite>
                    <p className="adam-testimonials__role">{role}</p>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}




