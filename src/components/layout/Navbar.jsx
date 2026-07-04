import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold">
          🌿 Organic Store
        </h1>

        <div className="flex gap-8">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/contact">Contact</Link>

          <Link to="/login">Login</Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;