type Field = { id: "name" | "phone"; label: string; type: string; autoComplete: string; value: string; error?: string };

type Props = {
  name: string;
  phone: string;
  errors: { name?: string; phone?: string };
  summary: string;
  doctorLabel: string;
  onChange: (field: "name" | "phone", value: string) => void;
  onSubmit: () => void;
};

export default function StepDetails({ name, phone, errors, summary, doctorLabel, onChange, onSubmit }: Props) {
  const fields: Field[] = [
    { id: "name", label: "Name", type: "text", autoComplete: "name", value: name, error: errors.name },
    { id: "phone", label: "Phone", type: "tel", autoComplete: "tel", value: phone, error: errors.phone },
  ];
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      {fields.map((f) => (
        <div key={f.id} className="mb-3.5">
          <label htmlFor={`b-${f.id}`} className="mb-2 ml-1.5 block text-sm">{f.label}</label>
          <input
            id={`b-${f.id}`}
            type={f.type}
            autoComplete={f.autoComplete}
            inputMode={f.id === "phone" ? "tel" : undefined}
            value={f.value}
            aria-invalid={!!f.error}
            aria-describedby={f.error ? `e-${f.id}` : undefined}
            onChange={(e) => onChange(f.id, e.target.value)}
            className="min-h-14 w-full rounded-full border border-line bg-white px-[22px] text-base transition-[border-color,box-shadow] focus:border-ink focus:shadow-[0_0_0_4px_rgb(29_37_35/0.06)] focus:outline-none aria-[invalid=true]:border-danger"
          />
          <em id={`e-${f.id}`} className="mt-1.5 ml-1.5 block min-h-[18px] text-[13px] text-danger not-italic">{f.error}</em>
        </div>
      ))}
      <div className="mt-1.5 mb-[22px] rounded-[22px] bg-bg px-[22px] py-4 text-[15px]">
        <b className="font-medium">{summary}</b>
        <span className="block text-mute">{doctorLabel}</span>
      </div>
      <button type="submit" className="btn w-full">Request appointment</button>
      <p className="mt-3.5 text-center text-[12.5px] text-mute">Demo booking: requests are not sent anywhere.</p>
    </form>
  );
}
