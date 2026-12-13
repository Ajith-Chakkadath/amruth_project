import type { z } from "zod";
import type { servicesPageHeroDataSchema } from "@/schemas/sections";
import { adamClinicServicesPageHeroDefaults } from "@/data/adam-clinic-services-sections";

type Content = z.infer<typeof servicesPageHeroDataSchema>;

export default function ServicesPageHeroSection({ content }: { content: Content }) {
  const badge = content.badge?.trim() || adamClinicServicesPageHeroDefaults.badge;
  const title = content.title?.trim() || adamClinicServicesPageHeroDefaults.title;
  const description = content.description?.trim() || adamClinicServicesPageHeroDefaults.description;

  return (
    <section className="adam-clinic-services-hero adam-clinic-services-hero--centered">
      <div className="adam-clinic-services-hero__shell">
        <div className="adam-clinic-services-hero__inner adam-clinic-services-hero__inner--centered">
          <p className="adam-clinic-services-hero__badge">{badge}</p>
          <h1 className="adam-clinic-services-hero__title">{title}</h1>
          <p className="adam-clinic-services-hero__description">{description}</p>
        </div>
      </div>
    </section>
  );
}






