import type { z } from "zod";
import type { servicesStatsDataSchema } from "@/schemas/sections";
import { theaServicesStatsDefaults } from "@/data/staynex-services-sections";

type Content = z.infer<typeof servicesStatsDataSchema>;

export default function ServicesStatsSection({ content }: { content: Content }) {
  const stats = content.stats?.length > 0 ? content.stats : theaServicesStatsDefaults.stats;

  return (
    <section className="staynex-services-stats">
      <div className="staynex-services-stats__shell">
        <div className="staynex-services-stats__grid">
          {stats.map((stat, index) => (
            <article key={`${stat.label}-${index}`} className="staynex-services-stats__item">
              <p className="staynex-services-stats__value">{stat.value}</p>
              <p className="staynex-services-stats__label">{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
