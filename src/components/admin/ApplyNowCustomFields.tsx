"use client";

export type CustomField = {
  label: string;
  placeholder: string;
  inputType: "text" | "email" | "number";
};

type ApplyNowCustomFieldsProps = {
  fields: CustomField[];
  onChange: (index: number, field: keyof CustomField, value: string) => void;
  onRemove: (index: number) => void;
  onAdd: () => void;
};

export default function ApplyNowCustomFields({
  fields,
  onChange,
  onRemove,
  onAdd,
}: ApplyNowCustomFieldsProps) {
  return (
    <>
      <h3 style={{ marginBottom: 0 }}>Additional input fields</h3>
      <p className="admin-muted" style={{ marginTop: 0 }}>
        Add extra fields that should appear in the form.
      </p>
      {fields.map((field, index) => (
        <div
          key={index}
          style={{
            display: "grid",
            gap: 8,
            padding: 12,
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            marginBottom: 8,
          }}
        >
          <input
            value={field.label}
            onChange={(e) => onChange(index, "label", e.target.value)}
            placeholder="Field label"
          />
          <input
            value={field.placeholder}
            onChange={(e) => onChange(index, "placeholder", e.target.value)}
            placeholder="Placeholder"
          />
          <select
            value={field.inputType}
            onChange={(e) => onChange(index, "inputType", e.target.value)}
          >
            <option value="text">Text</option>
            <option value="email">Email</option>
            <option value="number">Number</option>
          </select>
          <button type="button" className="admin-button-secondary" onClick={() => onRemove(index)}>
            Remove field
          </button>
        </div>
      ))}
      <button type="button" className="admin-button-secondary" onClick={onAdd}>
        Add input field
      </button>
    </>
  );
}
