import type { Metadata } from "next";
import { Inter, Open_Sans } from "next/font/google";
import "../styles.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "One World Business School & Incubation Centre",
    template: "%s | OWBS FZE",
  },
  description:
    "One World Business School & Incubation Centre",
  metadataBase: new URL(process.env.AUTH_URL ?? "http://localhost:3000"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  /* suppressHydrationWarning on html/body: browser extensions often inject attrs (e.g. cz-shortcut-listen). */
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${openSans.variable}`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
