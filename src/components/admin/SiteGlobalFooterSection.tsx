import type { ContactRow, FooterColumn, FooterLink } from "./site-global-types";
import { isLinkColumn } from "./site-global-utils";

export default function SiteGlobalFooterSection({
  footerColumns,
  updateFooterColumnTitle,
  updateFooterLink,
  addFooterLink,
  removeFooterLink,
  updateFooterContact,
  addFooterContactRow,
  removeFooterContactRow,
  addFooterColumn,
  removeFooterColumn,
}: {
  footerColumns: FooterColumn[];
  updateFooterColumnTitle: (index: number, title: string) => void;
  updateFooterLink: (columnIndex: number, linkIndex: number, field: keyof FooterLink, value: string) => void;
  addFooterLink: (index: number) => void;
  removeFooterLink: (columnIndex: number, linkIndex: number) => void;
  updateFooterContact: (columnIndex: number, rowIndex: number, field: keyof ContactRow, value: string) => void;
  addFooterContactRow: (index: number) => void;
  removeFooterContactRow: (columnIndex: number, rowIndex: number) => void;
  addFooterColumn: (kind: "links" | "contact") => void;
  removeFooterColumn: (index: number) => void;
}) {
  return (
    <>
      <h2>Footer columns</h2>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Build footer columns with forms instead of editing JSON directly.
      </p>
      {footerColumns.map((column, columnIndex) => (
        <div key={columnIndex} style={{ display: "grid", gap: 12, marginBottom: 16, padding: 16, border: "1px solid #e2e8f0", borderRadius: 12 }}>
          <label>
            Column title
            <input value={column.title} onChange={(e) => updateFooterColumnTitle(columnIndex, e.target.value)} placeholder="Quick Links" />
          </label>
          {isLinkColumn(column) ? (
            <div style={{ display: "grid", gap: 12 }}>
              <h3 style={{ margin: 0 }}>Links</h3>
              {column.links.map((link, linkIndex) => (
                <div key={linkIndex} style={{ display: "grid", gap: 8, padding: 12, border: "1px solid #e2e8f0", borderRadius: 10 }}>
                  <input value={link.label} onChange={(e) => updateFooterLink(columnIndex, linkIndex, "label", e.target.value)} placeholder="Link label" />
                  <button type="button" className="admin-button-secondary" onClick={() => removeFooterLink(columnIndex, linkIndex)}>Remove link</button>
                </div>
              ))}
              <button type="button" className="admin-button-secondary" onClick={() => addFooterLink(columnIndex)}>Add link</button>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              <h3 style={{ margin: 0 }}>Contact rows</h3>
              {column.contact.map((row, rowIndex) => (
                <div key={rowIndex} style={{ display: "grid", gap: 8, padding: 12, border: "1px solid #e2e8f0", borderRadius: 10 }}>
                  <select value={row.type} onChange={(e) => updateFooterContact(columnIndex, rowIndex, "type", e.target.value)}>
                    <option value="location">Location</option><option value="phone">Phone</option><option value="mail">Mail</option>
                  </select>
                  <input value={row.value} onChange={(e) => updateFooterContact(columnIndex, rowIndex, "value", e.target.value)} placeholder="info@example.com" />
                  <button type="button" className="admin-button-secondary" onClick={() => removeFooterContactRow(columnIndex, rowIndex)}>Remove contact row</button>
                </div>
              ))}
              <button type="button" className="admin-button-secondary" onClick={() => addFooterContactRow(columnIndex)}>Add contact row</button>
            </div>
          )}
          <button type="button" className="admin-button-secondary" onClick={() => removeFooterColumn(columnIndex)}>Remove column</button>
        </div>
      ))}
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="admin-button-secondary" onClick={() => addFooterColumn("links")}>Add links column</button>
        <button type="button" className="admin-button-secondary" onClick={() => addFooterColumn("contact")}>Add contact column</button>
      </div>
    </>
  );
}
