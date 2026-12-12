type Props = {
  seoDefaultTitle: string;
  setSeoDefaultTitle: (value: string) => void;
  seoDefaultDescription: string;
  setSeoDefaultDescription: (value: string) => void;
  clientLogosFlag: boolean;
  setClientLogosFlag: (value: boolean) => void;
};

export default function SiteGlobalSeoEditor({
  seoDefaultTitle, setSeoDefaultTitle, seoDefaultDescription, setSeoDefaultDescription,
  clientLogosFlag, setClientLogosFlag,
}: Props) {
  return (
    <div className="admin-section-group">
      <h2>SEO defaults</h2>
      <p className="admin-muted" style={{ marginTop: 0 }}>Used when a page has no custom SEO title or description.</p>
      <label>
        Default SEO title
        <input value={seoDefaultTitle} onChange={(e) => setSeoDefaultTitle(e.target.value)} />
      </label>
      <label>
        Default SEO description
        <textarea rows={3} value={seoDefaultDescription} onChange={(e) => setSeoDefaultDescription(e.target.value)} />
      </label>
      <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input type="checkbox" checked={clientLogosFlag} onChange={(e) => setClientLogosFlag(e.target.checked)} />
        Show client logos section when present on a page
      </label>
    </div>
  );
}
