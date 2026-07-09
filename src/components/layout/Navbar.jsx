import { Link } from "react-router-dom";
import { FiSearch, FiHeart, FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-3xl font-extrabold text-green-700">
          Nutri<span className="text-black">Dense</span>
        </div>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-10 font-medium text-gray-700">

          <li>
            <Link to="/" className="hover:text-green-700 transition">
              Home
            </Link>
          </li>

          <li>
            <Link to="/products" className="hover:text-green-700 transition">
              Products
            </Link>
          </li>

          <li>
            <a href="#categories" className="hover:text-green-700 transition">
              Categories
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-green-700 transition">
              About
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-green-700 transition">
              Contact
            </a>
          </li>

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-5">

          <FiSearch
            size={22}
            className="cursor-pointer hover:text-green-700"
          />

          <FiHeart
            size={22}
            className="cursor-pointer hover:text-green-700"
          />

          <Link to="/cart">
  <div className="relative cursor-pointer">
    <FiShoppingCart size={22} />

    {cartItems.length > 0 && (
      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
        {cartItems.length}
      </span>
    )}
  </div>
</Link>

          <button className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg transition">
            Shop Now
          </button>

        </div>

      </nav>
    </header>
  );
}

export default Navbar;