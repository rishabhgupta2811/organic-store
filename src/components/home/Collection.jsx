import honey from "../../assets/images/honey.jpg";
import protein from "../../assets/images/protein.jpg";
import salad from "../../assets/images/supplements.jpg";

function Collection() {
  const collections = [
    {
      title: "Organic Honey",
      desc: "Pure, natural sweetness from trusted farms.",
      image: honey,
    },
    {
      title: "Protein Powder",
      desc: "Premium plant-based protein for daily nutrition.",
      image: protein,
    },
    {
      title: "Healthy Supplements",
      desc: "Boost immunity and wellness every day.",
      image: salad,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Collection
          </h2>

          <p className="text-gray-500 mt-3">
            Wholesome products crafted with care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {collections.map((item, index) => (

            <div
              key={index}
              className="bg-green-50 rounded-3xl overflow-hidden shadow hover:shadow-xl transition duration-300"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {item.desc}
                </p>

                <button className="mt-5 text-green-700 font-semibold hover:underline">
                  Shop Now →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Collection;