import { Link } from "react-router-dom";
function ProductCard({ product }) {
  return (
  <Link to={`/products/${product.id}`}>
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl hover:scale-105 transition duration-300 text-center">

      <img
  src={product.image}
  alt={product.name}
  className="w-48 h-48 object-contain mx-auto mb-4"
/>

      <h2 className="text-2xl font-bold mb-2">
        {product.name}
      </h2>

      <p className="text-green-700 font-bold text-xl mb-2">
        ₹{product.price}
      </p>

      <p className="text-yellow-500 text-xl mb-4">
        {"⭐".repeat(product.rating)}
      </p>

      <button className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800">
        Add to Cart
      </button>

    </div>
  </Link>
);
}

export default ProductCard;