
export default function SiteGlobalMetaSection({
  brand,
  description,
  copyright,
  legalLinks,
  setBrand,
  setDescription,
  setCopyright,
  setLegalLinks,
}: {
  brand: string;
  description: string;
  copyright: string;
  legalLinks: string;
  setBrand: (value: string) => void;
  setDescription: (value: string) => void;
  setCopyright: (value: string) => void;
  setLegalLinks: (value: string) => void;
}) {
  return (
    <>
      <h2>Footer meta</h2>
      <label>Brand<input value={brand} onChange={(e) => setBrand(e.target.value)} /></label>
      <label>Description<textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} /></label>
      <label>Copyright<input value={copyright} onChange={(e) => setCopyright(e.target.value)} /></label>
      <label>
        Legal links (one per line: label|href)
        <textarea rows={3} value={legalLinks} onChange={(e) => setLegalLinks(e.target.value)} placeholder="Privacy Policy|/privacy" />
      </label>
    </>
  );
}
