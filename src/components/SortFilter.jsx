export default function SortFilter({ value, onChange }) {
  return (
    <label className="field">
      Sort by
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Default</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </label>
  );
}
