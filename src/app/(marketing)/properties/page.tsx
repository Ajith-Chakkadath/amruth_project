import MarketingPageView from "@/components/marketing/MarketingPageView";
import { buildPageMetadata } from "@/lib/metadata/page";

export async function generateMetadata() {
  return buildPageMetadata("properties");
}

export default function PropertiesPage() {
  return <MarketingPageView slug="properties" />;
}
