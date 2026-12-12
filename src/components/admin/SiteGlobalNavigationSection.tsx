import type { NavItem, PageSummary } from "./site-global-types";
import { getPageHref } from "./site-global-utils";

export default function SiteGlobalNavigationSection({
  navItems,
  pages,
  updateNav,
  addNavItem,
  removeNavItem,
}: {
  navItems: NavItem[];
  pages: PageSummary[];
  updateNav: (index: number, field: keyof NavItem, value: string) => void;
  addNavItem: () => void;
  removeNavItem: (index: number) => void;
}) {
  return (
    <>
      <h2>Navigation</h2>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Changing a navbar label only changes the text. To change the actual route, edit the
        page slug in <strong>Admin &gt; Pages</strong>.
      </p>
      {navItems.map((item, i) => (
        <div key={i} style={{ display: "grid", gap: 8, marginBottom: 12 }}>
          <select
            value={pages.some((page) => getPageHref(page) === item.href) ? item.href : ""}
            onChange={(e) => e.target.value && updateNav(i, "href", e.target.value)}
          >
            <option value="">Select an existing page route</option>
            {pages.map((page) => {
              const href = getPageHref(page);
              return <option key={page.slug} value={href}>{page.title} ({href})</option>;
            })}
          </select>
          <div style={{ display: "flex", gap: 8 }}>
            <input value={item.label} onChange={(e) => updateNav(i, "label", e.target.value)} placeholder="Label" />
            <input value={item.href} onChange={(e) => updateNav(i, "href", e.target.value)} placeholder="Href" />
          </div>
          <button type="button" className="admin-button-secondary" onClick={() => removeNavItem(i)}>
            Remove nav item
          </button>
          <p className="admin-muted" style={{ margin: 0 }}>
            Current link: <strong>{item.href || "(empty)"}</strong>
          </p>
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={addNavItem}>
        Add nav item
      </button>
    </>
  );
}
