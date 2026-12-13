import Link from "next/link";
import type { z } from "zod";
import type { productsFooterDataSchema } from "@/schemas/sections";
import { adamClinicProductsFooterDefaults } from "@/data/adam-clinic-products-sections";

type Content = z.infer<typeof productsFooterDataSchema>;

export default function ProductsFooterSection({ content }: { content: Content }) {
  const brand = content.brand?.trim() || adamClinicProductsFooterDefaults.brand;
  const copyright =
    content.copyright?.trim() || adamClinicProductsFooterDefaults.copyright;
  const links =
    content.links?.length > 0 ? content.links : adamClinicProductsFooterDefaults.links;

  return (
    <footer className="adam-clinic-products-footer" aria-label="Products page footer">
      <div className="adam-clinic-products-footer__shell">
        <div className="adam-clinic-products-footer__brand-wrap">
          <p className="adam-clinic-products-footer__brand">{brand}</p>
          <p className="adam-clinic-products-footer__copyright">{copyright}</p>
        </div>
        <nav className="adam-clinic-products-footer__nav" aria-label="Legal links">
          {links.map((item) => (
            <Link key={`${item.label}-${item.href}`} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}






