/**
 *@param {string} placeholder
 *@param {string} value
 *@param {(s: string)=> void} onChange
 */
export function Input({ onChange, value, placeholder }) {
  return (
    <div>
      <input
        type="text"
        value={value}
        className="form-control"
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
