function BestSeller() {
  const products = [
    {
      name: "Organic Almonds",
      price: "₹899",
      image: "🥜",
      badge: "🔥 Best Seller",
    },
    {
      name: "Natural Peanut Butter",
      price: "₹499",
      image: "🥣",
      badge: "🔥 Best Seller",
    },
    {
      name: "Organic Green Tea",
      price: "₹399",
      image: "🍵",
      badge: "🔥 Best Seller",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          🔥 Best Sellers
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {products.map((item, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-2xl shadow-lg p-6 hover:scale-105 transition duration-300"
            >

              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                {item.badge}
              </span>

              <div className="text-7xl text-center mt-5">
                {item.image}
              </div>

              <h3 className="text-2xl font-bold text-center mt-4">
                {item.name}
              </h3>

              <p className="text-center text-green-700 font-bold text-2xl mt-3">
                {item.price}
              </p>

              <button className="w-full mt-5 bg-green-700 text-white py-3 rounded-lg hover:bg-green-800">
                Buy Now
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default BestSeller;