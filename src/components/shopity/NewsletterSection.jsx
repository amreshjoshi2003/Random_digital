"use client";

const ShopifyInfo = () => {
  const features = [
    {
      title: "Boost Sales",
      description:
        "Proven Shopify strategies to increase revenue and improve conversions.",
    },
    {
      title: "Save Time",
      description:
        "Smart automation tools and workflows to simplify store management.",
    },
    {
      title: "Stay Ahead",
      description:
        "Get the latest Shopify updates, features, and e-commerce trends.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
          Grow Smarter with Shopify
        </h2>

        {/* Responsive Card Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition flex flex-col items-start"
            >
              <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopifyInfo;
