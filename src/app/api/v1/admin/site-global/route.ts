import { auth } from "@/auth";
import { jsonData, jsonError } from "@/lib/api-response";
import { headerActionsNeedMigration, resolveHeaderActions } from "@/lib/header-actions";
import { revalidateSiteGlobal } from "@/lib/revalidate-content";
import { connectMongo } from "@/lib/mongoose";
import { getSiteGlobalRaw } from "@/lib/content/site-global";
import SiteGlobal from "@/models/SiteGlobal";
import { defaultHeaderActions } from "@/data/site-defaults";
import { siteGlobalPayloadSchema } from "@/schemas/sections";

type StoredHeaderActions = Partial<typeof defaultHeaderActions>;

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  await connectMongo();
  let doc = await getSiteGlobalRaw();
  if (!doc) {
    return jsonError("not_found", "Site global not seeded", 404);
  }

  const storedHeaderActions = doc.headerActions as StoredHeaderActions | undefined;
  if (headerActionsNeedMigration(storedHeaderActions)) {
    const resolved = resolveHeaderActions(storedHeaderActions);
    doc = await SiteGlobal.findOneAndUpdate(
      { key: "default" },
      { $set: { headerActions: resolved } },
      { new: true },
    ).lean();
    revalidateSiteGlobal();
  }

  return jsonData(doc);
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return jsonError("unauthorized", "Sign in required", 401);
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("bad_request", "Invalid JSON", 400);
  }
  const parsed = siteGlobalPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError("validation_error", "Invalid payload", 422, parsed.error.flatten());
  }
  await connectMongo();
  const doc = await SiteGlobal.findOneAndUpdate(
    { key: "default" },
    {
      $set: {
        headerBrand: parsed.data.headerBrand,
        navItems: parsed.data.navItems,
        footerColumns: parsed.data.footerColumns,
        footerMeta: parsed.data.footerMeta,
        logoSrc: parsed.data.logoSrc,
        faviconSrc: parsed.data.faviconSrc,
        featureFlags: parsed.data.featureFlags ?? {},
        seoDefaults: parsed.data.seoDefaults,
        applyNowModal: parsed.data.applyNowModal,
        headerActions: parsed.data.headerActions,
      },
    },
    { new: true, upsert: true },
  ).lean();
  revalidateSiteGlobal();
  return jsonData(doc);
}
