function Testimonials() {
  const reviews = [
    {
      name: "Rishabh Kumar",
      review: "Amazing quality products. Fast delivery and fresh items.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Ankit Singh",
      review: "Best protein powder I have ever used.",
      rating: "⭐⭐⭐⭐⭐",
    },
    {
      name: "Priya Sharma",
      review: "Organic products at affordable prices.",
      rating: "⭐⭐⭐⭐⭐",
    },
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          What Our Customers Say ❤️
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:scale-105 transition duration-300"
            >

              <div className="text-4xl mb-4">👤</div>

              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <div className="text-yellow-500 text-xl mt-4">
                {item.rating}
              </div>

              <h3 className="font-bold text-xl text-green-700 mt-4">
                {item.name}
              </h3>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;