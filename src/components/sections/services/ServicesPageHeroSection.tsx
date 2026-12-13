import type { z } from "zod";
import type { servicesPageHeroDataSchema } from "@/schemas/sections";
import { theaServicesPageHeroDefaults } from "@/data/staynex-services-sections";

type Content = z.infer<typeof servicesPageHeroDataSchema>;

export default function ServicesPageHeroSection({ content }: { content: Content }) {
  const badge = content.badge?.trim() || theaServicesPageHeroDefaults.badge;
  const title = content.title?.trim() || theaServicesPageHeroDefaults.title;
  const description = content.description?.trim() || theaServicesPageHeroDefaults.description;

  return (
    <section className="staynex-services-hero staynex-services-hero--centered">
      <div className="staynex-services-hero__shell">
        <div className="staynex-services-hero__inner staynex-services-hero__inner--centered">
          <p className="staynex-services-hero__badge">{badge}</p>
          <h1 className="staynex-services-hero__title">{title}</h1>
          <p className="staynex-services-hero__description">{description}</p>
        </div>
      </div>
    </section>
  );
}
