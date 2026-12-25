
export default function FilterItem({ label, allLabel, items = [], value, onChange }) {
  return (
    <label className="filterField">
      <span>{label}:</span>
      <select value={value ?? "all"} onChange={onChange} aria-label={label}>
        <option value="all">{allLabel}</option>
        {items.map(item => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
    </label>
  )
}
