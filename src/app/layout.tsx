import type { Metadata, Viewport } from "next";
import "../styles.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Adam Clinic LLC",
    template: "%s | Adam Clinic LLC",
  },
  description:
    "Experience world-class healthcare with a personal touch. Adam Clinic LLC provides advanced technology and compassionate care for your well-being.",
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

