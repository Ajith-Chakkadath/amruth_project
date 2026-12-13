import type { z } from "zod";
import type { investmentMarketInsightsDataSchema } from "@/schemas/sections";
import { theaInvestmentMarketInsightsDefaults } from "@/data/staynex-investment-sections";
import {
  ChartLabels,
  InvestmentBarChart,
  InvestmentLineChart,
} from "./InvestmentChart";

type Content = z.infer<typeof investmentMarketInsightsDataSchema>;

export default function InvestmentMarketInsightsSection({ content }: { content: Content }) {
  const defaults = theaInvestmentMarketInsightsDefaults;
  const title = content.title?.trim() || defaults.title;
  const description = content.description?.trim() || defaults.description;
  const cards = content.cards?.length > 0 ? content.cards : defaults.cards;

  return (
    <section className="staynex-invest-insights">
      <div className="staynex-invest-insights__shell">
        <header className="staynex-invest-insights__header">
          <h2 className="staynex-invest-insights__title">{title}</h2>
          <p className="staynex-invest-insights__description">{description}</p>
        </header>

        <div className="staynex-invest-insights__grid">
          {cards.map((card, index) => {
            const variant = card.badgeVariant ?? "neutral";
            return (
              <article key={`${card.title}-${index}`} className="staynex-invest-insights__card">
                <div className="staynex-invest-insights__card-head">
                  <h3 className="staynex-invest-insights__card-title">{card.title}</h3>
                  <span
                    className={`staynex-invest-insights__badge staynex-invest-insights__badge--${variant}`}
                  >
                    {card.badge}
                  </span>
                </div>
                <p className="staynex-invest-insights__value">{card.mainValue}</p>
                <div className="staynex-invest-insights__chart">
                  {card.chartType === "line" ? (
                    <InvestmentLineChart
                      points={card.points}
                      className="staynex-invest-insights__chart-svg"
                    />
                  ) : (
                    <InvestmentBarChart
                      points={card.points}
                      className="staynex-invest-insights__chart-svg"
                    />
                  )}
                  <ChartLabels points={card.points} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
