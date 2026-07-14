import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <h2 className="text-center text-2xl text-gray-500">
            Your cart is empty.
          </h2>

        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* Left */}
            <div className="lg:col-span-2 space-y-6">

              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center justify-between bg-white shadow rounded-2xl p-6"
                >

                  <div className="flex items-center gap-6">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-28 object-contain"
                    />

                    <div>

                      <h2 className="text-xl font-bold">
                        {item.name}
                      </h2>

                      <p className="text-green-700 font-semibold">
                        ₹{item.price}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-200 w-8 h-8 rounded"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-200 w-8 h-8 rounded"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-4 text-red-500"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>

            {/* Right */}

            <div className="bg-green-50 rounded-2xl p-6 h-fit shadow">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4">

                <span>Subtotal</span>

                <span>₹{total}</span>

              </div>

              <div className="flex justify-between mb-4">

                <span>Delivery</span>

                <span>Free</span>

              </div>

              <hr />

              <div className="flex justify-between text-2xl font-bold mt-6">

                <span>Total</span>

                <span>₹{total}</span>

              </div>

              <Link to="/checkout">
  <button className="mt-8 w-full bg-green-700 text-white py-3 rounded-xl hover:bg-green-800">
    Proceed to Checkout
  </button>
</Link>

            </div>

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default Cart;