import type { Metadata, Viewport } from "next";
import { defaultPageSeoBySlug, defaultSeoDefaults } from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import { resolveSiteFavicon } from "@/lib/site-favicon";
import "../styles.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const global = await getSiteGlobalCached();
  const faviconSrc = resolveSiteFavicon(global?.faviconSrc as string | undefined);

  return {
    title: {
      default: defaultPageSeoBySlug.home.seoTitle,
      template: "%s",
    },
    description: defaultSeoDefaults.defaultDescription,
    metadataBase: new URL(process.env.AUTH_URL ?? "http://localhost:3000"),
    ...(faviconSrc
      ? {
          icons: {
            icon: [{ url: faviconSrc }],
            apple: [{ url: faviconSrc }],
          },
        }
      : {}),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* suppressHydrationWarning on html/body: browser extensions often inject attrs (e.g. cz-shortcut-listen). */
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="staynex-app" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
