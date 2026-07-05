import honey from "../../assets/images/honey.jpg";
import protein from "../../assets/images/protein.jpg";
import dryfruits from "../../assets/images/dryfruits.jpg";
import oats from "../../assets/images/oats.jpg";
import greentea from "../../assets/images/greentea.jpg";
import supplements from "../../assets/images/supplements.jpg";

function Categories() {
  const categories = [
  {
    name: "Organic Honey",
    image: honey,
  },
  {
    name: "Protein",
    image: protein,
  },
  {
    name: "Dry Fruits",
    image: dryfruits,
  },
  {
    name: "Organic Oats",
    image: oats,
  },
  {
    name: "Green Tea",
    image: greentea,
  },
  {
    name: "Supplements",
    image: supplements,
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

              <img
  src={category.image}
  alt={category.name}
  className="w-20 h-20 object-cover rounded-full mx-auto"
/>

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