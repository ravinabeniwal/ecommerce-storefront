export default function SearchBar({ value, onChange }) {
  return (
    <label className="field search">
      Search products
      <input type="search" value={value} placeholder="Search by title"
        onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
