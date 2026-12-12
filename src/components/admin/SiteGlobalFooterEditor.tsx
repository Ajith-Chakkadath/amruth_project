import ContactHqIconPicker from "@/components/admin/ContactHqIconPicker";
import { defaultFooterColumns } from "@/data/site-defaults";
import type { ContactRow, FooterLink, NavItem, PageSummary } from "@/components/admin/site-global-types";

type Props = {
  footerBrand: string;
  setFooterBrand: (value: string) => void;
  footerDescription: string;
  setFooterDescription: (value: string) => void;
  linkColumnTitle: string;
  setLinkColumnTitle: (value: string) => void;
  linkColumnLinks: FooterLink[];
  setLinkColumnLinks: (value: FooterLink[]) => void;
  contactColumnTitle: string;
  setContactColumnTitle: (value: string) => void;
  contactRows: ContactRow[];
  setContactRows: (value: ContactRow[]) => void;
  footerCopyright: string;
  setFooterCopyright: (value: string) => void;
  footerCtaLabel: string;
  setFooterCtaLabel: (value: string) => void;
  footerCtaHref: string;
  setFooterCtaHref: (value: string) => void;
  pages: PageSummary[];
  updateFooterLink: (index: number, field: keyof FooterLink, value: string) => void;
  addFooterLink: () => void;
  removeFooterLink: (index: number) => void;
  updateContactRow: (index: number, field: keyof ContactRow, value: string) => void;
  addContactRow: () => void;
  removeContactRow: (index: number) => void;
  getPageHref: (page: PageSummary) => string;
};

const defaultLinkColumn = defaultFooterColumns.find((column) => "links" in column) as {
  title: string;
  links: FooterLink[];
};
const defaultContactColumn = defaultFooterColumns.find((column) => "contact" in column) as {
  title: string;
  contact: ContactRow[];
};

export default function SiteGlobalFooterEditor(props: Props) {
  const {
    footerBrand, setFooterBrand, footerDescription, setFooterDescription,
    linkColumnTitle, setLinkColumnTitle, linkColumnLinks, setLinkColumnLinks,
    contactColumnTitle, setContactColumnTitle, contactRows, setContactRows,
    footerCopyright, setFooterCopyright, footerCtaLabel, setFooterCtaLabel,
    footerCtaHref, setFooterCtaHref, pages, updateFooterLink, addFooterLink,
    removeFooterLink, updateContactRow, addContactRow, removeContactRow, getPageHref,
  } = props;

  return (
    <div className="admin-section-group">
      <h2>Footer</h2>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Matches the site footer: brand column, link column, contact column, copyright, and CTA button.
      </p>
      <label>
        Brand name
        <input value={footerBrand} onChange={(e) => setFooterBrand(e.target.value)} placeholder="CRYPTONEXIS LIMITED" />
      </label>
      <label>
        Brand description
        <textarea rows={3} value={footerDescription} onChange={(e) => setFooterDescription(e.target.value)} />
      </label>

      <div className="admin-section-card">
        <h3 style={{ margin: "0 0 12px" }}>Link column</h3>
        <p className="admin-muted" style={{ margin: "0 0 12px" }}>
          Middle footer column — page links (Home, About Us, Service, NFT Projects, Contact Us).
        </p>
        <label>
          Column heading
          <input value={linkColumnTitle} onChange={(e) => setLinkColumnTitle(e.target.value)} placeholder="LINK" />
        </label>
        {linkColumnLinks.map((link, index) => (
          <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
            <h4 style={{ margin: "0 0 8px" }}>Link {index + 1}</h4>
            <label>
              Page route
              <select
                value={pages.some((page) => getPageHref(page) === link.href) ? link.href : ""}
                onChange={(e) => { if (e.target.value) updateFooterLink(index, "href", e.target.value); }}
              >
                <option value="">Select page…</option>
                {pages.map((page) => { const href = getPageHref(page); return <option key={page.slug} value={href}>{page.title} ({href})</option>; })}
              </select>
            </label>
            <label>
              Link label
              <input value={link.label} onChange={(e) => updateFooterLink(index, "label", e.target.value)} placeholder="Home" />
            </label>
            <label>
              Link URL
              <input value={link.href} onChange={(e) => updateFooterLink(index, "href", e.target.value)} placeholder="/" />
            </label>
            <button type="button" className="admin-button-secondary" onClick={() => removeFooterLink(index)} disabled={linkColumnLinks.length === 1}>Remove link</button>
          </div>
        ))}
        <button type="button" className="admin-button-secondary" onClick={addFooterLink} style={{ marginTop: 12 }}>Add footer link</button>
        <button type="button" className="admin-button-secondary" style={{ marginTop: 8, marginLeft: 8 }} onClick={() => { setLinkColumnTitle(defaultLinkColumn.title); setLinkColumnLinks([...defaultLinkColumn.links]); }}>Reset links to defaults</button>
      </div>

      <div className="admin-section-card">
        <h3 style={{ margin: "0 0 12px" }}>Contact column</h3>
        <p className="admin-muted" style={{ margin: "0 0 12px" }}>Right footer column — address, email, and the request credentials button.</p>
        <label>
          Column heading
          <input value={contactColumnTitle} onChange={(e) => setContactColumnTitle(e.target.value)} placeholder="CONTACT INFO" />
        </label>
        {contactRows.map((row, index) => (
          <div key={index} className="admin-section-card" style={{ marginTop: 12 }}>
            <h4 style={{ margin: "0 0 8px" }}>{row.type === "location" ? "Address" : row.type === "mail" ? "Email" : "Phone"}</h4>
            <div>
              <span className="admin-field-label">Icon</span>
              <ContactHqIconPicker value={row.type} onChange={(value) => { if (value === "location" || value === "mail" || value === "phone") updateContactRow(index, "type", value); }} />
            </div>
            <label>
              {row.type === "location" ? "Address" : row.type === "mail" ? "Email address" : "Phone number"}
              <textarea rows={row.type === "location" ? 3 : 2} value={row.value} onChange={(e) => updateContactRow(index, "value", e.target.value)} placeholder={row.type === "location" ? "RAK Economic Zone, Building 4, Ras Al Khaimah, United Arab Emirates" : row.type === "mail" ? "inquiry@cryptonexis.com" : "+971 (0) 7 204 1111"} />
            </label>
            <button type="button" className="admin-button-secondary" onClick={() => removeContactRow(index)} disabled={contactRows.length === 1}>Remove contact line</button>
          </div>
        ))}
        <button type="button" className="admin-button-secondary" onClick={addContactRow} style={{ marginTop: 12 }}>Add contact line</button>
        <button type="button" className="admin-button-secondary" style={{ marginTop: 8, marginLeft: 8 }} onClick={() => { setContactColumnTitle(defaultContactColumn.title); setContactRows([...defaultContactColumn.contact]); }}>Reset contact to defaults</button>
        <div className="admin-section-card" style={{ marginTop: 16, background: "#f8fafc" }}>
          <h4 style={{ margin: "0 0 12px" }}>Request credentials button</h4>
          <label>Button label<input value={footerCtaLabel} onChange={(e) => setFooterCtaLabel(e.target.value)} placeholder="REQUEST CREDENTIALS" /></label>
          <label>Button URL<input value={footerCtaHref} onChange={(e) => setFooterCtaHref(e.target.value)} placeholder="/contact" /></label>
        </div>
      </div>

      <label>
        Copyright line
        <input value={footerCopyright} onChange={(e) => setFooterCopyright(e.target.value)} placeholder="© 2024 CRYPTONEXIS LIMITED. UAE REGULATED. RAK ECONOMIC ZONE." />
      </label>
    </div>
  );
}
