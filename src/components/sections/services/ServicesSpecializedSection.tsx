import Image from "next/image";
import type { z } from "zod";
import type { servicesSpecializedDataSchema } from "@/schemas/sections";
import { theaServicesSpecializedDefaults } from "@/data/staynex-services-sections";
import ServicesCapabilityIcon from "./ServicesCapabilityIcon";

type Content = z.infer<typeof servicesSpecializedDataSchema>;
type Tile = Content["tiles"][number];

function resolveTile(tiles: Tile[], variant: Tile["variant"]): Tile {
  return (
    tiles.find((t) => t.variant === variant) ??
    theaServicesSpecializedDefaults.tiles.find((t) => t.variant === variant)!
  );
}

function StatTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "stat") return null;
  return (
    <article className="staynex-services-specialized__tile staynex-services-specialized__tile--stat">
      <ServicesCapabilityIcon
        name={tile.icon || "microscope"}
        className="staynex-services-specialized__tile-icon staynex-services-specialized__tile-icon--green"
      />
      <p className="staynex-services-specialized__stat-value">{tile.value}</p>
      <p className="staynex-services-specialized__stat-label">{tile.label}</p>
    </article>
  );
}

function ImageTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "image") return null;
  const image =
    tile.image?.trim() ||
    (theaServicesSpecializedDefaults.tiles.find((t) => t.variant === "image")?.image ?? "");
  return (
    <article className="staynex-services-specialized__tile staynex-services-specialized__tile--image">
      {image ? (
        <Image
          className="staynex-services-specialized__tile-photo"
          src={image}
          alt=""
          width={400}
          height={520}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="staynex-services-specialized__tile-photo-placeholder" aria-hidden="true" />
      )}
    </article>
  );
}

function BrandTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "brand") return null;
  const image =
    tile.image?.trim() ||
    (theaServicesSpecializedDefaults.tiles.find((t) => t.variant === "brand")?.image ?? "");
  return (
    <article className="staynex-services-specialized__tile staynex-services-specialized__tile--brand">
      {image ? (
        <Image
          className="staynex-services-specialized__brand-logo"
          src={image}
          alt=""
          width={80}
          height={80}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="staynex-services-specialized__brand-mark" aria-hidden="true" />
      )}
      {tile.brandLine ? (
        <p className="staynex-services-specialized__brand-line">{tile.brandLine}</p>
      ) : null}
      {tile.brandSub ? (
        <p className="staynex-services-specialized__brand-sub">{tile.brandSub}</p>
      ) : null}
    </article>
  );
}

function ProductTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "product") return null;
  return (
    <article className="staynex-services-specialized__tile staynex-services-specialized__tile--product">
      <ServicesCapabilityIcon
        name={tile.icon || "robotArm"}
        className="staynex-services-specialized__tile-icon staynex-services-specialized__tile-icon--white"
      />
      <p className="staynex-services-specialized__product-title">{tile.title}</p>
      <p className="staynex-services-specialized__product-label">{tile.label}</p>
    </article>
  );
}

export default function ServicesSpecializedSection({ content }: { content: Content }) {
  const title = content.title?.trim() || theaServicesSpecializedDefaults.title;
  const items =
    content.items?.length > 0 ? content.items : theaServicesSpecializedDefaults.items;
  const tiles =
    content.tiles?.length === 4 ? content.tiles : theaServicesSpecializedDefaults.tiles;

  const statTile = resolveTile(tiles, "stat");
  const imageTile = resolveTile(tiles, "image");
  const brandTile = resolveTile(tiles, "brand");
  const productTile = resolveTile(tiles, "product");

  return (
    <section className="staynex-services-specialized">
      <div className="staynex-services-specialized__shell">
        <div className="staynex-services-specialized__inner">
          <div className="staynex-services-specialized__copy">
            <h2 className="staynex-services-specialized__title">{title}</h2>
            <div className="staynex-services-specialized__list">
              {items.map((item) => (
                <div
                  key={item.title}
                  className={`staynex-services-specialized__item staynex-services-specialized__item--${item.accent}`}
                >
                  <h3 className="staynex-services-specialized__item-title">{item.title}</h3>
                  <p className="staynex-services-specialized__item-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="staynex-services-specialized__grid">
            <div className="staynex-services-specialized__col staynex-services-specialized__col--short-tall">
              <StatTile tile={statTile} />
              <ImageTile tile={imageTile} />
            </div>
            <div className="staynex-services-specialized__col staynex-services-specialized__col--tall-short">
              <BrandTile tile={brandTile} />
              <ProductTile tile={productTile} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
