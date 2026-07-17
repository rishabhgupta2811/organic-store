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

  const isFavourite = wishlistItems.some(
    (item) => item.id === product.id
  );

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

      {/* Product Image */}

      <div className="relative bg-[#F8FAF5] overflow-hidden">

        {/* Discount */}

        <span className="absolute top-4 left-4 z-10 bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {product.discount}% OFF
        </span>

        {/* Wishlist */}

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow hover:scale-110 transition"
        >
          {isFavourite ? (
            <FaHeart className="text-red-500 text-lg" />
          ) : (
            <FiHeart className="text-lg" />
          )}
        </button>

        {/* Product Image */}

        <Link to={`/products/${product.id}`}>

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 md:h-64 object-contain p-6 transition duration-500 group-hover:scale-110"
          />

        </Link>

      </div>

      {/* Product Info */}

      <div className="p-5">

        {/* Brand */}

        <p className="text-sm text-green-700 font-medium">
          {product.brand}
        </p>

        {/* Name */}

        <Link to={`/products/${product.id}`}>

          <h3 className="mt-2 text-lg md:text-xl font-bold text-gray-900 hover:text-green-700 transition">
            {product.name}
          </h3>

        </Link>

        {/* Rating */}

        <div className="flex items-center justify-between mt-3">

          <div className="flex items-center gap-2">
            <span className="bg-green-700 text-white text-xs px-2 py-1 rounded">
              ⭐ {product.rating}
            </span>

            <span className="text-sm text-gray-500">
              ({product.reviews} Reviews)
            </span>
          </div>

        </div>

        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
          Free Delivery
        </span>

      </div>

      {/* Price */}

      <div className="flex items-center gap-3 mt-4">

        <span className="text-2xl font-bold text-green-700">
          ₹{product.price}
        </span>

        <span className="text-gray-400 line-through">
          ₹{product.oldPrice}
        </span>

        <p
          className={`mt-2 text-sm font-medium ${product.stock > 20
              ? "text-green-600"
              : "text-red-600"
            }`}
        >
          {product.stock > 20
            ? "In Stock"
            : "Only Few Left"}
        </p>

      </div>

      {/* Buttons */}

      <div className="mt-6 space-y-3">

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold transition"
        >
          🛒 Add to Cart
        </button>

        <Link
          to={`/products/${product.id}`}
          className="block w-full text-center border border-green-700 text-green-700 py-3 rounded-xl hover:bg-green-700 hover:text-white transition"
        >
          View Details
        </Link>

      </div>

    </div>

    
  );
}

export default ProductCard;