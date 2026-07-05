import { useParams } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { products } from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h1 className="text-center text-3xl mt-20">Product Not Found</h1>;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto py-16 px-6">

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-green-50 rounded-2xl flex items-center justify-center p-10">

            <img
  src={product.image}
  alt={product.name}
  className="w-full max-w-md mx-auto object-contain"
/>

          </div>

          <div>

            <h1 className="text-5xl font-bold">
              {product.name}
            </h1>

            <p className="text-yellow-500 text-2xl mt-4">
              {"⭐".repeat(product.rating)}
            </p>

            <h2 className="text-4xl text-green-700 font-bold mt-5">
              ₹{product.price}
            </h2>

            <p className="mt-6 text-gray-600">
              Category: {product.category}
            </p>

            <p className="mt-4">
              100% Organic Product with premium quality and worldwide delivery.
            </p>

            <button className="mt-8 bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800">
              Add to Cart
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;