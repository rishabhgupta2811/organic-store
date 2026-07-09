import {
  FaLeaf,
  FaTruck,
  FaShieldAlt,
  FaHeartbeat,
  FaRecycle,
  FaStar,
} from "react-icons/fa";

function WhyChoose() {
  const features = [
    {
      icon: <FaLeaf className="text-5xl text-green-600" />,
      title: "100% Organic",
      desc: "Fresh products sourced directly from trusted farms.",
    },
    {
      icon: <FaTruck className="text-5xl text-green-600" />,
      title: "Fast Delivery",
      desc: "Quick and safe delivery to your doorstep.",
    },
    {
      icon: <FaShieldAlt className="text-5xl text-green-600" />,
      title: "Premium Quality",
      desc: "Every product is quality tested before delivery.",
    },
    {
      icon: <FaHeartbeat className="text-5xl text-green-600" />,
      title: "Rich Nutrition",
      desc: "Healthy foods packed with essential nutrients.",
    },
    {
      icon: <FaRecycle className="text-5xl text-green-600" />,
      title: "Eco Friendly",
      desc: "Sustainable packaging for a greener future.",
    },
    {
      icon: <FaStar className="text-5xl text-green-600" />,
      title: "Trusted Brand",
      desc: "Thousands of happy customers choose NutriDense.",
    },
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700">
          Why Choose NutriDense?
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Healthy Living Starts With Healthy Choices
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow hover:shadow-xl hover:-translate-y-2 transition duration-300 text-center"
            >

              <div className="flex justify-center">
                {feature.icon}
              </div>

              <h3 className="mt-5 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;