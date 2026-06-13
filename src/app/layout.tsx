import type { Metadata, Viewport } from "next";
import { defaultPageSeoBySlug, defaultSeoDefaults } from "@/data/site-defaults";
import "../styles.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: defaultPageSeoBySlug.home.seoTitle,
    template: "%s",
  },
  description: defaultSeoDefaults.defaultDescription,
  metadataBase: new URL(process.env.AUTH_URL ?? "http://localhost:3000"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* suppressHydrationWarning on html/body: browser extensions often inject attrs (e.g. cz-shortcut-listen). */
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="owtc-app" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

