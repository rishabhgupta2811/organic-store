import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

function Wishlist() {
  const { wishlistItems } = useContext(WishlistContext);

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          My Wishlist ❤️
        </h1>

        {wishlistItems.length === 0 ? (

          <h2 className="text-center text-2xl text-gray-500">
            Your wishlist is empty.
          </h2>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {wishlistItems.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-2xl shadow p-6"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-contain"
                />

                <h2 className="text-xl font-bold mt-4">
                  {item.name}
                </h2>

                <p className="text-green-700 text-xl font-semibold mt-2">
                  ₹{item.price}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default Wishlist;