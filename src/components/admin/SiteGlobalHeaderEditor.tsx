import Link from "next/link";
import type { NavItem, PageSummary } from "@/components/admin/site-global-types";

type Props = {
  headerBrand: string;
  setHeaderBrand: (value: string) => void;
  navItems: NavItem[];
  pages: PageSummary[];
  updateNav: (index: number, field: keyof NavItem, value: string) => void;
  addNavItem: () => void;
  removeNavItem: (index: number) => void;
  getPageHref: (page: PageSummary) => string;
};

export default function SiteGlobalHeaderEditor({
  headerBrand,
  setHeaderBrand,
  navItems,
  pages,
  updateNav,
  addNavItem,
  removeNavItem,
  getPageHref,
}: Props) {
  return (
    <div className="admin-section-group">
      <h2>Header</h2>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Text brand on the left and navigation links on the right, matching the live site header.
      </p>

      <label>
        Brand title
        <input
          value={headerBrand}
          onChange={(e) => setHeaderBrand(e.target.value)}
          placeholder="CRYPTONEXIS LIMITED"
        />
      </label>

      <h3 style={{ marginBottom: 8 }}>Navigation links</h3>
      {navItems.map((item, index) => (
        <div key={index} className="admin-section-card">
          <label>
            Page route
            <select
              value={pages.some((page) => getPageHref(page) === item.href) ? item.href : ""}
              onChange={(e) => {
                if (e.target.value) updateNav(index, "href", e.target.value);
              }}
            >
              <option value="">Select page…</option>
              {pages.map((page) => {
                const href = getPageHref(page);
                return <option key={page.slug} value={href}>{page.title} ({href})</option>;
              })}
            </select>
          </label>
          <label>
            Link label
            <input
              value={item.label}
              onChange={(e) => updateNav(index, "label", e.target.value)}
              placeholder="Home"
            />
          </label>
          <label>
            URL
            <input
              value={item.href}
              onChange={(e) => updateNav(index, "href", e.target.value)}
              placeholder="/about"
            />
          </label>
          <button type="button" className="admin-button-secondary" onClick={() => removeNavItem(index)}>
            Remove link
          </button>
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={addNavItem}>
        Add navigation link
      </button>
    </div>
  );
}
