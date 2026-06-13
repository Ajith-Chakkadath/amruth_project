import { Suspense } from "react";
import {
  defaultApplyNowModal,
  defaultFooterMeta,
  defaultHeaderActions,
  defaultNavItems,
} from "@/data/site-defaults";
import { getSiteGlobalCached } from "@/lib/content/site-global";
import { resolveHeaderBrand } from "@/lib/header-brand";
import { resolveFooterContent } from "@/lib/resolve-site-footer";
import ConditionalSiteFooter from "@/components/layout/ConditionalSiteFooter";
import { type FooterColumn } from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteScrollManager from "@/components/layout/SiteScrollManager";
import ApplyNowModal from "@/components/apply/ApplyNowModal";

export const dynamic = "force-dynamic";

export default async function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const global = await getSiteGlobalCached();

  const navItems =
    (global?.navItems as typeof defaultNavItems) ?? defaultNavItems;
  const headerBrand = resolveHeaderBrand(
    (global?.headerBrand as string | undefined) ??
      (global?.footerMeta as { brand?: string } | undefined)?.brand,
  );
  const { columns: footerColumns, meta: footerMeta } = resolveFooterContent(
    global?.footerColumns as FooterColumn[] | undefined,
    global?.footerMeta as typeof defaultFooterMeta | undefined,
  );
  const applyNowModal = {
    ...defaultApplyNowModal,
    ...((global?.applyNowModal as Partial<typeof defaultApplyNowModal> | undefined) ?? {}),
  };
  const headerActions = {
    ...defaultHeaderActions,
    ...((global?.headerActions as Partial<typeof defaultHeaderActions> | undefined) ?? {}),
  };
  return (
    <div className="owtc-app cx-site">
      <Suspense fallback={null}>
        <SiteScrollManager />
      </Suspense>
      <SiteHeader
        navItems={navItems}
        brandTitle={headerBrand}
        headerActions={headerActions}
      />
      <main className="cx-site__main">{children}</main>
      <ApplyNowModal content={applyNowModal} />
      <ConditionalSiteFooter columns={footerColumns} meta={footerMeta} />
    </div>
  );
}
