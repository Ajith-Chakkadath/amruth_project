import Image from "next/image";
import type { z } from "zod";
import type { homeProductCategoriesDataSchema } from "@/schemas/sections";

type HomeProductCategoriesContent = z.infer<typeof homeProductCategoriesDataSchema>;

type CategoryItem = HomeProductCategoriesContent["categories"][number];

const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    layout: "tall",
    title: "Luxury Residences",
    description: "Curated villas, penthouses, and private residences.",
    image: "",
    theme: "pharma",
  },
  {
    layout: "wide",
    title: "Investment Properties",
    description: "Yield-focused residential and commercial opportunities.",
    image: "",
    theme: "equipment",
  },
  {
    layout: "small",
    title: "Leasing Options",
    description: "",
    image: "",
    theme: "surgical",
  },
  {
    layout: "small",
    title: "Property Advisory",
    description: "",
    image: "",
    theme: "consumables",
  },
];

function CategoryCard({ category }: { category: CategoryItem }) {
  const layout = category.layout || "small";
  const theme = category.theme || "pharma";
  const hasDescription = Boolean(category.description?.trim());

  return (
    <article
      className={`staynex-products__card staynex-products__card--${layout} staynex-products__card--${theme}`}
    >
      {category.image?.trim() ? (
        <Image
          className="staynex-products__card-image"
          src={category.image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <div className="staynex-products__card-overlay">
        <h3 className="staynex-products__card-title">{category.title}</h3>
        {hasDescription ? (
          <p className="staynex-products__card-desc">{category.description}</p>
        ) : null}
      </div>
    </article>
  );
}

export default function HomeProductCategoriesSection({
  content,
  anchorId,
}: {
  content: HomeProductCategoriesContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || "Product Categories";
  const categories =
    content.categories && content.categories.length >= 4
      ? content.categories.slice(0, 4)
      : DEFAULT_CATEGORIES;

  const tall = categories.find((c) => c.layout === "tall") ?? categories[0];
  const wide = categories.find((c) => c.layout === "wide") ?? categories[1];
  const smallCards = categories.filter((c) => c.layout === "small");
  const bottomLeft = smallCards[0] ?? categories[2];
  const bottomRight = smallCards[1] ?? categories[3];

  return (
    <section className="staynex-products" id={anchorId ?? undefined}>
      <div className="staynex-products__shell">
        <h2 className="staynex-products__title">{title}</h2>

        <div className="staynex-products__grid">
          <div className="staynex-products__col staynex-products__col--tall">
            <CategoryCard category={tall} />
          </div>
          <div className="staynex-products__col staynex-products__col--stack">
            <CategoryCard category={wide} />
            <div className="staynex-products__row">
              <CategoryCard category={bottomLeft} />
              <CategoryCard category={bottomRight} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
