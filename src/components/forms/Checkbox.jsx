/**
 * @param onChange
 * @param label
 * @param checked
 * @
 */
export function Checkbox({ checked, label, onChange, id }) {
  return (
    <div className="form-check">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        className="form-check-input"
        onChange={(e) => onChange(e.target.checked)}
      />
      <label htmlFor={id} className="form-check-label">
        {label}
      </label>
    </div>
  );
}
