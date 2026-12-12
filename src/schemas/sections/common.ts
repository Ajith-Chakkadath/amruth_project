import { z } from "zod";

export const safeHrefSchema = z.string().trim().refine((value) => {
  if (
    !value ||
    (value.startsWith("/") && !value.startsWith("//")) ||
    value.startsWith("./") ||
    value.startsWith("../") ||
    value.startsWith("#")
  ) {
    return true;
  }

  try {
    const protocol = new URL(value).protocol;
    return ["http:", "https:", "mailto:", "tel:"].includes(protocol);
  } catch {
    return false;
  }
}, "Link must be a relative path or use http(s), mailto, or tel");
