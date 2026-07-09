import heroImage from "../../assets/images/hero.png";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-[#F8FAF5] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <p className="text-green-700 font-semibold uppercase tracking-widest">
            Welcome to NutriDense
          </p>

          <h1 className="text-6xl font-bold text-gray-900 leading-tight mt-4">
            Fresh Nutrition
            <br />
            Naturally Delicious.
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-8">
            Discover premium organic foods, natural supplements,
            proteins and healthy products carefully selected for
            your family's wellness.
          </p>

          <div className="flex gap-4 mt-8">

            <Link to="/products">
              <Button>
                Shop Now
              </Button>
            </Link>

            <Link to="/products">
              <Button variant="outline">
                Explore Products
              </Button>
            </Link>

          </div>

          <div className="grid grid-cols-3 gap-8 mt-12">

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                10K+
              </h2>
              <p className="text-gray-500">
                Happy Customers
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                500+
              </h2>
              <p className="text-gray-500">
                Organic Products
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-700">
                4.9★
              </h2>
              <p className="text-gray-500">
                Customer Rating
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <img
            src={heroImage}
            alt="Healthy Organic Food"
            className="w-full max-w-xl drop-shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;