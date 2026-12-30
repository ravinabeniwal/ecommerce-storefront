export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <label className="field">
      Category
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </label>
  );
}
