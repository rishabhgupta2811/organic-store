import { Link } from "react-router-dom";
import { useContext } from "react";

import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

function ProductCard({ product }) {

  const { addToCart } = useContext(CartContext);

  const { wishlistItems, toggleWishlist } =
    useContext(WishlistContext);

  const isFavourite = wishlistItems.find(
    (item) => item.id === product.id
  );

  return (
    <div className="bg-white rounded-3xl shadow-md overflow-hidden hover:shadow-2xl transition duration-300 group">

      {/* Top */}
      <div className="relative bg-green-50">

        <span className="absolute left-4 top-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {product.discount}% OFF
        </span>

        <button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  }}
  className="absolute right-4 top-4 bg-white p-2 rounded-full shadow hover:bg-red-50 transition z-20"
>
  {isFavourite ? (
    <FaHeart className="text-red-500 text-xl" />
  ) : (
    <FiHeart className="text-xl" />
  )}
</button>

        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full object-contain p-6 group-hover:scale-105 transition"
          />
        </Link>

      </div>

      {/* Details */}
      <div className="p-6">

        <h3 className="text-xl font-bold">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          {product.brand}
        </p>

        <div className="flex items-center gap-2 mt-3">

          <span className="text-yellow-500">
            ⭐ {product.rating}
          </span>

          <span className="text-gray-400 text-sm">
            ({product.reviews} Reviews)
          </span>

        </div>

        <div className="flex items-center gap-3 mt-4">

          <span className="text-2xl font-bold text-green-700">
            ₹{product.price}
          </span>

          <span className="line-through text-gray-400">
            ₹{product.oldPrice}
          </span>

        </div>

        <button
          onClick={() => addToCart(product)}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;