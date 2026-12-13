"use client";

import Image from "next/image";

import { useState } from "react";
import type { z } from "zod";
import type { homeTestimonialsDataSchema } from "@/schemas/sections";
import { theaHomeTestimonialsDefaults } from "@/data/staynex-home-sections";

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


export default function HomeTestimonialsSection({
  content,
  anchorId,
}: {
  content: HomeTestimonialsContent;
  anchorId?: string;
}) {
  const eyebrow = content.eyebrow?.trim() || theaHomeTestimonialsDefaults.eyebrow;
  const title = content.title?.trim() || theaHomeTestimonialsDefaults.title;
  const items =
    content.items && content.items.length > 0
      ? content.items
      : theaHomeTestimonialsDefaults.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev">("next");
  const active = items[activeIndex] ?? items[0];
  const role = active.role?.trim() || "Client";
  const image = active.image?.trim();

  function showTestimonial(index: number) {
    if (index === activeIndex) return;
    setSlideDirection(index > activeIndex ? "next" : "prev");
    setActiveIndex(index);
  }

  return (
    <section className="staynex-testimonials" id={anchorId ?? "testimonials"}>
      <div className="staynex-testimonials__shell">
        <header className="staynex-testimonials__header">
          <p className="staynex-testimonials__eyebrow">{eyebrow}</p>
          <h2 className="staynex-testimonials__title">{title}</h2>
        </header>

        <div className="staynex-testimonials__panel">
          <div
            key={activeIndex}
            className={`staynex-testimonials__slide staynex-testimonials__slide--${slideDirection}`}
            aria-live="polite"
          >
            <div className="staynex-testimonials__quote-card">
              <span className="staynex-testimonials__quote-mark staynex-testimonials__quote-mark--open" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="staynex-testimonials__quote">
                <p>{active.quote}</p>
              </blockquote>
              <span className="staynex-testimonials__quote-mark staynex-testimonials__quote-mark--close" aria-hidden="true">
                &rdquo;
              </span>
            </div>
            <footer className="staynex-testimonials__author">
              <div className="staynex-testimonials__author-text">
                <cite className="staynex-testimonials__name">{active.name}</cite>
                <p className="staynex-testimonials__role">{role}</p>
              </div>
              {image ? (
                <Image
                  className="staynex-testimonials__avatar"
                  src={image}
                  alt={`${active.name}, ${role}`}
                  width={56}
                  height={56}
                  decoding="async"
                  loading="lazy"
                />
              ) : (
                <span className="staynex-testimonials__avatar staynex-testimonials__avatar--initials" aria-hidden="true">
                  {getInitials(active.name)}
                </span>
              )}
            </footer>
          </div>
        </div>

        {items.length > 1 ? (
          <div className="staynex-testimonials__dots" role="tablist" aria-label="Testimonials">
            {items.map((item, index) => (
              <button
                key={`${item.name}-${index}`}
                type="button"
                className={`staynex-testimonials__dot${index === activeIndex ? " is-active" : ""}`}
                aria-label={`Show testimonial from ${item.name}`}
                aria-selected={index === activeIndex}
                onClick={() => showTestimonial(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
