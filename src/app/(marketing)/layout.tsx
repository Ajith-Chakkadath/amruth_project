import {
  defaultApplyNowModal,
  defaultFooterColumns,
  defaultFooterMeta,
  defaultNavItems,
} from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import ApplyNowModal from "@/components/apply/ApplyNowModal";
import { Suspense } from "react";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const global = await getSiteGlobalCached();

  const navItems =
    (global?.navItems as typeof defaultNavItems) ?? defaultNavItems;
  const footerColumns =
    (global?.footerColumns as typeof defaultFooterColumns) ??
    defaultFooterColumns;
  const footerMeta =
    (global?.footerMeta as typeof defaultFooterMeta) ?? defaultFooterMeta;
  const applyNowModal = {
    ...defaultApplyNowModal,
    ...((global?.applyNowModal as Partial<typeof defaultApplyNowModal> | undefined) ?? {}),
  };
  return (
    <div className="owtc-app">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Suspense fallback={null}>
        <SiteHeader navItems={navItems} />
      </Suspense>
      <main id="main-content">{children}</main>
      <Suspense fallback={null}>
        <ApplyNowModal content={applyNowModal} />
      </Suspense>
      <SiteFooter columns={footerColumns} meta={footerMeta} />
    </div>
  );
}
