import Image from "next/image";
import type { z } from "zod";
import type { projectsGridDataSchema } from "@/schemas/sections";

type ProjectsGridContent = z.infer<typeof projectsGridDataSchema>;

const DEFAULT_ITEMS = [
  {
    category: "Hospital Supply",
    title: "Regional Hospital Supply",
    image: "/Clients/Modern hospital hallway with clean lines.png",
  },
  {
    category: "Equipment",
    title: "Clinical Equipment Rollout",
    image: "/services/equipment-trading.jpg",
  },
  {
    category: "Pharmaceuticals",
    title: "Essential Medicines Support",
    image: "/products/Pharmaceutical collection.png",
  },
  {
    category: "Logistics",
    title: "Healthcare Supply Chain",
    image: "/Clients/supply-chain.jpg",
  },
  {
    category: "Care Network",
    title: "Clinical Provider Network",
    image: "/home/Medical Equipment.png",
  },
  {
    category: "Storage",
    title: "Medical Storage Coordination",
    image: "/services/Pharmaceutical storage facility.png",
  },
];

export default function ProjectsGridSection({ content }: { content?: ProjectsGridContent }) {
  const items =
    content?.items && content.items.length > 0 ? content.items : DEFAULT_ITEMS;

  return (
    <section className="cx-projects-grid" aria-label="Project portfolio">
      <ul className="cx-projects-grid__list">
        {items.map((item) => (
          <li key={`${item.category}-${item.title}`} className="cx-projects-grid__item">
            <div className="cx-projects-grid__media">
              <Image
                src={item.image}
                alt={item.title}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cx-projects-grid__caption">
              <p className="cx-projects-grid__category">{item.category}</p>
              <h2 className="cx-projects-grid__title">{item.title}</h2>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
