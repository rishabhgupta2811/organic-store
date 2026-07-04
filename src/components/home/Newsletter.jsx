function Newsletter() {
  return (
    <section className="py-20 bg-green-700 text-white">
      <div className="max-w-4xl mx-auto text-center px-6">

        <h2 className="text-4xl font-bold mb-4">
          Subscribe to Our Newsletter 📧
        </h2>

        <p className="text-lg text-green-100 mb-8">
          Get updates on new organic products, healthy tips, and exclusive offers.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 rounded-lg text-black w-full md:w-96 focus:outline-none"
          />

          <button
            className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-100 transition"
          >
            Subscribe
          </button>

        </div>

      </div>
    </section>
  );
}

export default Newsletter;