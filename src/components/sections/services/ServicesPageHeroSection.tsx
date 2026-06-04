import type { z } from "zod";
import type { servicesPageHeroDataSchema } from "@/schemas/sections";
import { theaServicesPageHeroDefaults } from "@/data/thea-services-sections";

type Content = z.infer<typeof servicesPageHeroDataSchema>;

export default function ServicesPageHeroSection({ content }: { content: Content }) {
  const badge = content.badge?.trim() || theaServicesPageHeroDefaults.badge;
  const title = content.title?.trim() || theaServicesPageHeroDefaults.title;
  const description = content.description?.trim() || theaServicesPageHeroDefaults.description;

  return (
    <section className="thea-services-hero thea-services-hero--centered">
      <div className="thea-services-hero__shell">
        <div className="thea-services-hero__inner thea-services-hero__inner--centered">
          <p className="thea-services-hero__badge">{badge}</p>
          <h1 className="thea-services-hero__title">{title}</h1>
          <p className="thea-services-hero__description">{description}</p>
        </div>
      </div>
    </section>
  );
}
