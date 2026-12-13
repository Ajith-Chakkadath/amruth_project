import Image from "next/image";
import type { z } from "zod";
import type { investmentRoiOpportunitiesDataSchema } from "@/schemas/sections";
import { theaInvestmentRoiOpportunitiesDefaults } from "@/data/staynex-investment-sections";

type Content = z.infer<typeof investmentRoiOpportunitiesDataSchema>;

export default function InvestmentRoiOpportunitiesSection({ content }: { content: Content }) {
  const defaults = theaInvestmentRoiOpportunitiesDefaults;
  const title = content.title?.trim() || defaults.title;
  const description = content.description?.trim() || defaults.description;
  const items = content.items?.length > 0 ? content.items : defaults.items;

  return (
    <section className="staynex-invest-roi">
      <div className="staynex-invest-roi__shell">
        <header className="staynex-invest-roi__header">
          <h2 className="staynex-invest-roi__title">{title}</h2>
          <p className="staynex-invest-roi__description">{description}</p>
        </header>

        <div className="staynex-invest-roi__grid">
          {items.map((item, index) => {
            const fallback = defaults.items[index % defaults.items.length];
            const image = item.image?.trim() || fallback.image;
            const href = item.href?.trim() || "/contact";

            return (
              <article key={`${item.title}-${index}`} className="staynex-invest-roi__card">
                <a className="staynex-invest-roi__card-link" href={href}>
                  <div className="staynex-invest-roi__media">
                    <Image
                      className="staynex-invest-roi__image"
                      src={image}
                      alt={`${item.title} — ${item.category} investment opportunity`}
                      width={400}
                      height={280}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="staynex-invest-roi__overlay">
                      <p className="staynex-invest-roi__category">{item.category}</p>
                      <h3 className="staynex-invest-roi__name">{item.title}</h3>
                    </div>
                  </div>
                  <p className="staynex-invest-roi__yield">{item.yieldLabel}</p>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
