function SortDropdown({ sort, setSort }) {
  return (
    <div className="mb-6">
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="border rounded-lg p-3"
      >
        <option value="">Sort Products</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </div>
  );
}

export default SortDropdown;