import type { z } from "zod";
import Link from "next/link";
import type { introDataSchema } from "@/schemas/sections";
import SimpleIcon from "../SimpleIcon";

type IntroContent = z.infer<typeof introDataSchema>;

const DEFAULT_STATS = [
  { value: "UAE", label: "JURISDICTION" },
  { value: "RAK", label: "ECONOMIC ZONE" },
];

export default function IntroSection({
  content,
  anchorId,
}: {
  content: IntroContent;
  anchorId?: string;
}) {
  const rawTitle =
    Array.isArray(content.title) && content.title.length > 0
      ? content.title
      : ["The Foundation of", "Exceptional Living"];

  const titleLines =
    rawTitle.length >= 2
      ? rawTitle
      : rawTitle[0]?.includes("Foundation of") && rawTitle[0]?.includes("Exceptional Living")
        ? ["The Foundation of", "Exceptional Living"]
        : rawTitle;

  const description =
    typeof content.description === "string" && content.description.trim() !== ""
      ? content.description
      : "Staynex Real Estate stands at the forefront of premium property advisory in the UAE, helping clients make confident decisions across buying, selling, leasing, and investment.";

  const more =
    typeof content.more === "string" && content.more.trim() !== ""
      ? content.more
      : "Our approach is built on three core pillars: local market intelligence, trusted guidance, and meticulous attention to every property detail.";

  const stats =
    content.stats && content.stats.length > 0 ? content.stats : DEFAULT_STATS;

  const cardLabel = content.cardLabel?.trim() || "PROPERTY EXPERTISE";
  const cardDescription =
    content.cardDescription?.trim() ||
    "Our team combines local market knowledge with a global perspective to guide every Staynex property decision.";
  const cardLinkLabel = content.cardLinkLabel?.trim() || "EXPLORE OUR APPROACH";
  const cardHref = content.cardHref?.trim() || "/about";

  return (
    <section className="staynex-foundation" id={anchorId ?? undefined}>
      <div className="section-shell staynex-foundation__inner">
        <div className="staynex-foundation__left">
          <h2 className="staynex-foundation__title">
            {titleLines.slice(0, 2).map((line, i) => (
              <span key={`${line}-${i}`}>{line}</span>
            ))}
          </h2>
          <p className="staynex-foundation__description">{description}</p>
          <p className="staynex-foundation__description">{more}</p>

          <div className="staynex-foundation__divider" aria-hidden="true" />

          <div className="staynex-foundation__stats" role="list">
            {stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="staynex-foundation__stat" role="listitem">
                <p className="staynex-foundation__stat-value">{stat.value}</p>
                <p className="staynex-foundation__stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="staynex-foundation__right" aria-label="Licensing authority">
          <div className="staynex-foundation-card">
            <div className="staynex-foundation-card__icon" aria-hidden="true">
              <span className="staynex-foundation-card__icon-ring">
                <SimpleIcon name="shield" className="staynex-foundation-card__icon-svg" />
              </span>
            </div>
            <p className="staynex-foundation-card__label">{cardLabel}</p>
            <p className="staynex-foundation-card__text">{cardDescription}</p>
            <Link className="staynex-foundation-card__link" href={cardHref}>
              {cardLinkLabel}
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
