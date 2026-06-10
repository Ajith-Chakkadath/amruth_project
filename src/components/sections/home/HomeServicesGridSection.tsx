import type { z } from "zod";
import type { homeServicesGridDataSchema } from "@/schemas/sections";
import { theaHomeServicesDefaults } from "@/data/thea-home-sections";
import HomeHelpIcon, {
  type HomeHelpIconName,
  isHomeHelpIconName,
} from "@/components/sections/home/HomeHelpIcon";

type HomeServicesGridContent = z.infer<typeof homeServicesGridDataSchema>;
type ServiceItem = HomeServicesGridContent["items"][number];

const FALLBACK_ICONS: HomeHelpIconName[] = ["buy", "sell", "rent", "invest"];

function resolveIcon(item: ServiceItem, index: number): HomeHelpIconName {
  if (item.icon && isHomeHelpIconName(item.icon)) return item.icon;
  const key = item.title.trim().toLowerCase();
  if (key === "buy") return "buy";
  if (key === "sell") return "sell";
  if (key === "rent") return "rent";
  if (key === "invest") return "invest";
  return FALLBACK_ICONS[index % FALLBACK_ICONS.length];
}

export default function HomeServicesGridSection({
  content,
  anchorId,
}: {
  content: HomeServicesGridContent;
  anchorId?: string;
}) {
  const title = content.title?.trim() || theaHomeServicesDefaults.title;
  const items =
    content.items && content.items.length > 0 ? content.items : theaHomeServicesDefaults.items;

  return (
    <section className="staynex-help" id={anchorId ?? "services"}>
      <div className="staynex-help__shell">
        <header className="staynex-help__header">
          <h2 className="staynex-help__title">{title}</h2>
          <span className="staynex-help__underline" aria-hidden="true" />
        </header>

        <div className="staynex-help__grid">
          {items.map((item, index) => {
            const icon = resolveIcon(item, index);
            const href = item.href?.trim() || "/contact";
            const linkLabel = item.linkLabel?.trim() || "Learn more";

            return (
              <article key={`${item.title}-${index}`} className="staynex-help__card">
                <span className="staynex-help__icon-wrap" aria-hidden="true">
                  <HomeHelpIcon name={icon} className="staynex-help__icon" />
                </span>
                <h3 className="staynex-help__card-title">{item.title}</h3>
                <p className="staynex-help__card-text">{item.description}</p>
                <a className="staynex-help__link" href={href}>
                  {linkLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
