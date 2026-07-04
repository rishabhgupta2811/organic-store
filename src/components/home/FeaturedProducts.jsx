function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Organic Honey",
      price: "₹499",
      rating: "⭐⭐⭐⭐⭐",
      image: "🍯",
    },
    {
      id: 2,
      name: "Protein Powder",
      price: "₹1499",
      rating: "⭐⭐⭐⭐⭐",
      image: "💪",
    },
    {
      id: 3,
      name: "Organic Oats",
      price: "₹299",
      rating: "⭐⭐⭐⭐",
      image: "🌾",
    },
    {
      id: 4,
      name: "Green Tea",
      price: "₹399",
      rating: "⭐⭐⭐⭐⭐",
      image: "🍵",
    },
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
            >

              <div className="text-7xl text-center">
                {product.image}
              </div>

              <h3 className="text-xl font-bold mt-4 text-center">
                {product.name}
              </h3>

              <p className="text-center mt-2">
                {product.rating}
              </p>

              <p className="text-center text-2xl font-bold text-green-700 mt-2">
                {product.price}
              </p>

              <button className="w-full bg-green-700 text-white py-3 rounded-lg mt-5 hover:bg-green-800">
                🛒 Add to Cart
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;