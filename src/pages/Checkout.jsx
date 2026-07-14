import { useContext } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Shipping Form */}
          <div className="bg-white shadow rounded-2xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Shipping Address
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3"
              />


              <input
                type="text"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3"
              />

              <textarea
                placeholder="Complete Address"
                rows="4"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="text"
                placeholder="City"
                className="w-full border rounded-lg p-3"
              />

              <input
                type="text"
                placeholder="Pincode"
                className="w-full border rounded-lg p-3"
              />

            </form>

          </div>

          {/* Order Summary */}

          <div className="bg-green-50 rounded-2xl p-8 shadow">

            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex justify-between mb-4"
              >

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>

              </div>

            ))}

            <hr className="my-6" />

            <div className="flex justify-between text-2xl font-bold">

              <span>Total</span>

              <span>₹{total}</span>

            </div>

            <button className="w-full mt-8 bg-green-700 text-white py-3 rounded-xl hover:bg-green-800">
              Proceed to Payment
            </button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Checkout;