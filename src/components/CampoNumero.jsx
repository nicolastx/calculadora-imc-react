export default function CampoNumero({
  label,
  value,
  onChange,
  placeholder,
  step = "any",
}) {
  return (
    <div className="campo">
      <label>{label}</label>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
