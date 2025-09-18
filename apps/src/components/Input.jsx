export default function Input({
  label,
  className = "",
  ...props // type, value, onChange, placeholder, min, max, etc.
}) {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <input
        className={`field-input ${className}`}
        {...props}
        required={props.required ?? true}
      />
    </label>
  );
}
