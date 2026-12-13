import Image from "next/image";
import type { z } from "zod";
import type { investmentAdvisoryDataSchema } from "@/schemas/sections";
import { theaInvestmentAdvisoryDefaults } from "@/data/staynex-investment-sections";

type Content = z.infer<typeof investmentAdvisoryDataSchema>;

function TrendUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 11 6 7l3 3 5-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M2.5 8h11M8 2.5c1.8 1.6 2.8 3.6 2.8 5.5S9.8 11.9 8 13.5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export default function InvestmentAdvisorySection({ content }: { content: Content }) {
  const defaults = theaInvestmentAdvisoryDefaults;
  const eyebrow = content.eyebrow?.trim() || defaults.eyebrow;
  const title = content.title?.trim() || defaults.title;
  const description = content.description?.trim() || defaults.description;
  const ctaLabel = content.ctaLabel?.trim() || defaults.ctaLabel;
  const ctaHref = content.ctaHref?.trim() || defaults.ctaHref;
  const image = content.image?.trim() || defaults.image;
  const stats = content.stats?.length > 0 ? content.stats : defaults.stats;

  return (
    <section className="staynex-invest-advisory">
      <div className="staynex-invest-advisory__shell">
        <div className="staynex-invest-advisory__hero">
          <figure className="staynex-invest-advisory__figure">
            <Image
              className="staynex-invest-advisory__image"
              src={image}
              alt={`${title} — investment advisory`}
              width={560}
              height={420}
              decoding="async"
              loading="lazy"
            />
          </figure>
          <div className="staynex-invest-advisory__copy">
            <p className="staynex-invest-advisory__eyebrow">{eyebrow}</p>
            <h1 className="staynex-invest-advisory__title">{title}</h1>
            <p className="staynex-invest-advisory__description">{description}</p>
            <a className="staynex-invest-advisory__cta" href={ctaHref}>
              {ctaLabel}
            </a>
          </div>
        </div>

        <div className="staynex-invest-advisory__stats">
          {stats.map((stat, index) => (
            <article key={`${stat.label}-${index}`} className="staynex-invest-advisory__stat">
              <p className="staynex-invest-advisory__stat-label">{stat.label}</p>
              <p className="staynex-invest-advisory__stat-value">{stat.value}</p>
              <p className="staynex-invest-advisory__stat-trend">
                {stat.trendIcon === "globe" ? (
                  <GlobeIcon className="staynex-invest-advisory__stat-icon" />
                ) : (
                  <TrendUpIcon className="staynex-invest-advisory__stat-icon" />
                )}
                <span>{stat.trend}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
