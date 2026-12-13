import MarketingImage from "@/components/sections/MarketingImage";
import type { z } from "zod";
import type { servicesSpecializedDataSchema } from "@/schemas/sections";
import { adamClinicServicesSpecializedDefaults } from "@/data/adam-clinic-services-sections";
import ServicesCapabilityIcon from "./ServicesCapabilityIcon";
import { brandLogoAlt, serviceIllustrationAlt } from "@/lib/image-alt";

type Content = z.infer<typeof servicesSpecializedDataSchema>;
type Tile = Content["tiles"][number];

function resolveTile(tiles: Tile[], variant: Tile["variant"]): Tile {
  return (
    tiles.find((t) => t.variant === variant) ??
    adamClinicServicesSpecializedDefaults.tiles.find((t) => t.variant === variant)!
  );
}

function StatTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "stat") return null;
  return (
    <article className="adam-clinic-services-specialized__tile adam-clinic-services-specialized__tile--stat">
      <ServicesCapabilityIcon
        name={tile.icon || "microscope"}
        className="adam-clinic-services-specialized__tile-icon adam-clinic-services-specialized__tile-icon--green"
      />
      <p className="adam-clinic-services-specialized__stat-value">{tile.value}</p>
      <p className="adam-clinic-services-specialized__stat-label">{tile.label}</p>
    </article>
  );
}

function ImageTile({ tile, sectionTitle }: { tile: Tile; sectionTitle: string }) {
  if (tile.variant !== "image") return null;
  const image =
    tile.image?.trim() ||
    (adamClinicServicesSpecializedDefaults.tiles.find((t) => t.variant === "image")?.image ?? "");
  return (
    <article className="adam-clinic-services-specialized__tile adam-clinic-services-specialized__tile--image">
      {image ? (
        <MarketingImage
          className="adam-clinic-services-specialized__tile-photo"
          src={image}
          alt={serviceIllustrationAlt(sectionTitle)}
          width={400}
          height={520}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="adam-clinic-services-specialized__tile-photo-placeholder" aria-hidden="true" />
      )}
    </article>
  );
}

function BrandTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "brand") return null;
  const image =
    tile.image?.trim() ||
    (adamClinicServicesSpecializedDefaults.tiles.find((t) => t.variant === "brand")?.image ?? "");
  return (
    <article className="adam-clinic-services-specialized__tile adam-clinic-services-specialized__tile--brand">
      {image ? (
        <MarketingImage
          className="adam-clinic-services-specialized__brand-logo"
          src={image}
          alt={brandLogoAlt(tile.brandLine ?? "Adam Clinic")}
          width={80}
          height={80}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="adam-clinic-services-specialized__brand-mark" aria-hidden="true" />
      )}
      {tile.brandLine ? (
        <p className="adam-clinic-services-specialized__brand-line">{tile.brandLine}</p>
      ) : null}
      {tile.brandSub ? (
        <p className="adam-clinic-services-specialized__brand-sub">{tile.brandSub}</p>
      ) : null}
    </article>
  );
}

function ProductTile({ tile }: { tile: Tile }) {
  if (tile.variant !== "product") return null;
  return (
    <article className="adam-clinic-services-specialized__tile adam-clinic-services-specialized__tile--product">
      <ServicesCapabilityIcon
        name={tile.icon || "robotArm"}
        className="adam-clinic-services-specialized__tile-icon adam-clinic-services-specialized__tile-icon--white"
      />
      <p className="adam-clinic-services-specialized__product-title">{tile.title}</p>
      <p className="adam-clinic-services-specialized__product-label">{tile.label}</p>
    </article>
  );
}

export default function ServicesSpecializedSection({ content }: { content: Content }) {
  const title = content.title?.trim() || adamClinicServicesSpecializedDefaults.title;
  const items =
    content.items?.length > 0 ? content.items : adamClinicServicesSpecializedDefaults.items;
  const tiles =
    content.tiles?.length === 4 ? content.tiles : adamClinicServicesSpecializedDefaults.tiles;

  const statTile = resolveTile(tiles, "stat");
  const imageTile = resolveTile(tiles, "image");
  const brandTile = resolveTile(tiles, "brand");
  const productTile = resolveTile(tiles, "product");

  return (
    <section className="adam-clinic-services-specialized">
      <div className="adam-clinic-services-specialized__shell">
        <div className="adam-clinic-services-specialized__inner">
          <div className="adam-clinic-services-specialized__copy">
            <h2 className="adam-clinic-services-specialized__title">{title}</h2>
            <div className="adam-clinic-services-specialized__list">
              {items.map((item) => (
                <div
                  key={item.title}
                  className={`adam-clinic-services-specialized__item adam-clinic-services-specialized__item--${item.accent}`}
                >
                  <h3 className="adam-clinic-services-specialized__item-title">{item.title}</h3>
                  <p className="adam-clinic-services-specialized__item-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="adam-clinic-services-specialized__grid">
            <div className="adam-clinic-services-specialized__col adam-clinic-services-specialized__col--short-tall">
              <StatTile tile={statTile} />
              <ImageTile tile={imageTile} sectionTitle={title} />
            </div>
            <div className="adam-clinic-services-specialized__col adam-clinic-services-specialized__col--tall-short">
              <BrandTile tile={brandTile} />
              <ProductTile tile={productTile} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}





