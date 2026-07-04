function Hero() {
  return (
    <section className="bg-gradient-to-r from-green-100 to-green-50 py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Left Side */}
        <div className="md:w-1/2">

          <h1 className="text-6xl font-bold text-green-700 leading-tight">
            Eat Healthy
            <br />
            Live Better 🌿
          </h1>

          <p className="text-xl text-gray-700 mt-6">
            100% Organic Nutrition Products delivered worldwide.
          </p>

          <div className="mt-8 flex gap-4">

            <button className="bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800 transition">
              Shop Now
            </button>

            <button className="border-2 border-green-700 text-green-700 px-8 py-3 rounded-lg hover:bg-green-700 hover:text-white transition">
              Learn More
            </button>

          </div>

        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">

          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=700"
            alt="Organic Food"
            className="rounded-3xl shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;