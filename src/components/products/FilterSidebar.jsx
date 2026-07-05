const categories = [
  "All",
  "Honey",
  "Protein",
  "Dry Fruits",
  "Oats",
  "Tea",
  "Supplements",
];

function FilterSidebar({ category, setCategory }) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-bold mb-3">Categories</h2>

      <div className="flex flex-wrap gap-3">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-4 py-2 rounded-lg border transition ${
              category === item
                ? "bg-green-700 text-white"
                : "bg-white hover:bg-green-100"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterSidebar;