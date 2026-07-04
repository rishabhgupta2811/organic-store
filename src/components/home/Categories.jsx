function Categories() {
  const categories = [
    {
      name: "Organic Honey",
      icon: "🍯",
    },
    {
      name: "Protein",
      icon: "💪",
    },
    {
      name: "Dry Fruits",
      icon: "🥜",
    },
    {
      name: "Organic Oats",
      icon: "🌾",
    },
    {
      name: "Green Tea",
      icon: "🍵",
    },
    {
      name: "Supplements",
      icon: "💊",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
          Shop by Categories
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {categories.map((category, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-2xl p-6 shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer text-center"
            >

              <div className="text-6xl">
                {category.icon}
              </div>

              <h3 className="mt-4 font-semibold text-lg">
                {category.name}
              </h3>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Categories;