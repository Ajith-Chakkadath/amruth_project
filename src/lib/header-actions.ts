import { defaultHeaderActions } from "@/data/site-defaults";
import { normalizeSitePath } from "@/lib/site-path";

const LEGACY_INQUIRE_PATH =
  /^\/(?:appointments?|apply-now|doctors?|book-now)(?:\/|$)/i;

function isLegacyInquireHref(href: string): boolean {
  const path = href.split(/[?#]/)[0] ?? "";
  if (!path || path === "/") return false;
  return LEGACY_INQUIRE_PATH.test(path);
}

/** Normalize header CTA settings and replace legacy clinic / booking URLs with Staynex contact. */
export function resolveHeaderActions(
  stored?: Partial<typeof defaultHeaderActions> | null,
): typeof defaultHeaderActions {
  const merged = { ...defaultHeaderActions, ...(stored ?? {}) };

  const inquireLabel = /book now/i.test(merged.inquireLabel ?? "")
    ? defaultHeaderActions.inquireLabel
    : merged.inquireLabel?.trim() || defaultHeaderActions.inquireLabel;

  let inquireHref = normalizeSitePath(
    merged.inquireHref ?? defaultHeaderActions.inquireHref,
    defaultHeaderActions.inquireHref,
  );

  if (isLegacyInquireHref(inquireHref)) {
    inquireHref = defaultHeaderActions.inquireHref;
  }

  return {
    contactLabel: merged.contactLabel?.trim() || defaultHeaderActions.contactLabel,
    inquireLabel,
    inquireHref,
  };
}

export function headerActionsNeedMigration(
  stored?: Partial<typeof defaultHeaderActions> | null,
): boolean {
  if (!stored) return false;
  const resolved = resolveHeaderActions(stored);
  const rawHref = stored.inquireHref?.trim() ?? "";
  const rawLabel = stored.inquireLabel?.trim() ?? "";
  return (
    resolved.inquireHref !== rawHref ||
    resolved.inquireLabel !== rawLabel ||
    /book now/i.test(rawLabel)
  );
}
