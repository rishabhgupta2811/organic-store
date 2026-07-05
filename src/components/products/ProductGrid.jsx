import { useState } from "react";

import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import FilterSidebar from "./FilterSidebar";
import SortDropdown from "./SortDropdown";

import { products } from "../../data/products";

function ProductGrid() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <section className="py-12 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center text-green-700 mb-10">
          Our Products
        </h1>

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterSidebar
          category={category}
          setCategory={setCategory}
        />

        <SortDropdown
          sort={sort}
          setSort={setSort}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default ProductGrid;