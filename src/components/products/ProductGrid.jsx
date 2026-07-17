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

  const [priceRange, setPriceRange] = useState(5000);
  const [rating, setRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("");
    setPriceRange(5000);
    setRating(0);
    setInStockOnly(false);
  };

  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesPrice = product.price <= priceRange;

    const matchesRating = product.rating >= rating;

    const matchesStock =
      !inStockOnly || product.stock > 0;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesRating &&
      matchesStock
    );
  });

  switch (sort) {
    case "low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;

    case "discount":
      filteredProducts.sort((a, b) => b.discount - a.discount);
      break;

    case "popular":
      filteredProducts.sort((a, b) => b.reviews - a.reviews);
      break;

    default:
      break;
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
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          rating={rating}
          setRating={setRating}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          clearFilters={clearFilters}
        />

        <SortDropdown
          sort={sort}
          setSort={setSort}
        />

        <p className="text-gray-600 mb-6">
          Showing <span className="font-semibold">{filteredProducts.length}</span> Products
        </p>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">

            <h2 className="text-3xl font-bold text-gray-800">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try changing your search or filters.
            </p>

          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default ProductGrid;