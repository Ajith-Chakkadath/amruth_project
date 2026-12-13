import type { Metadata, Viewport } from "next";
import "../styles.css";
import { defaultFaviconSrc, defaultSeoDefaults } from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import { resolveFaviconMetadata } from "@/lib/metadata/favicon";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const global = await getSiteGlobalCached();
  const seoDefaults =
    (global?.seoDefaults as { defaultDescription?: string } | undefined) ?? {};
  const faviconSrc = (global?.faviconSrc as string | undefined) ?? defaultFaviconSrc;

  return {
    title: {
      default: "Adam Clinic LLC",
      template: "%s | Adam Clinic LLC",
    },
    description:
      seoDefaults.defaultDescription?.trim() || defaultSeoDefaults.defaultDescription,
    metadataBase: new URL(process.env.AUTH_URL ?? "http://localhost:3000"),
    icons: resolveFaviconMetadata(faviconSrc),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* suppressHydrationWarning on html/body: browser extensions often inject attrs (e.g. cz-shortcut-listen). */
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="adam-clinic-app" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
