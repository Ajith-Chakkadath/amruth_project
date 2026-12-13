import Image from "next/image";
import type { z } from "zod";
import type { investmentStrategiesDataSchema } from "@/schemas/sections";
import { theaInvestmentStrategiesDefaults } from "@/data/staynex-investment-sections";
import InvestmentStrategyIcon from "./InvestmentStrategyIcon";

type Content = z.infer<typeof investmentStrategiesDataSchema>;

export default function InvestmentStrategiesSection({ content }: { content: Content }) {
  const defaults = theaInvestmentStrategiesDefaults;
  const title = content.title?.trim() || defaults.title;
  const items = content.items?.length > 0 ? content.items : defaults.items;
  const ctaAvatars =
    content.ctaAvatars && content.ctaAvatars.length > 0
      ? content.ctaAvatars
      : defaults.ctaAvatars;
  const ctaText = content.ctaText?.trim() || defaults.ctaText;
  const ctaButtonLabel = content.ctaButtonLabel?.trim() || defaults.ctaButtonLabel;
  const ctaButtonHref = content.ctaButtonHref?.trim() || defaults.ctaButtonHref;

  return (
    <section className="staynex-invest-strategies">
      <div className="staynex-invest-strategies__shell">
        <div className="staynex-invest-strategies__panel">
          <h2 className="staynex-invest-strategies__title">{title}</h2>

          <div className="staynex-invest-strategies__grid">
            {items.map((item, index) => (
              <article key={`${item.title}-${index}`} className="staynex-invest-strategies__item">
                <span className="staynex-invest-strategies__icon-wrap" aria-hidden="true">
                  <InvestmentStrategyIcon name={item.icon} className="staynex-invest-strategies__icon" />
                </span>
                <h3 className="staynex-invest-strategies__item-title">{item.title}</h3>
                <p className="staynex-invest-strategies__item-text">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="staynex-invest-strategies__cta">
            <div className="staynex-invest-strategies__cta-copy">
              {ctaAvatars && ctaAvatars.length > 0 ? (
                <div className="staynex-invest-strategies__avatars">
                  {ctaAvatars.map((avatar, index) => (
                    <Image
                      key={`${avatar}-${index}`}
                      className="staynex-invest-strategies__avatar"
                      src={avatar}
                      alt={`Investment advisor portrait ${index + 1}`}
                      width={36}
                      height={36}
                    />
                  ))}
                </div>
              ) : null}
              <p className="staynex-invest-strategies__cta-text">{ctaText}</p>
            </div>
            <a className="staynex-invest-strategies__cta-btn" href={ctaButtonHref}>
              {ctaButtonLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
