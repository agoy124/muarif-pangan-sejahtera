import SectionTitle from "../components/SectionTitle";

const products = [
  {
    id: 1,
    name: "Wood Biomass Briquettes",
    description:
      "High calorific value fuel made from 100% natural wood waste. Perfect for industrial heating and power generation.",
    specifications: [
      "Calorific Value: 4500-5000 kcal/kg",
      "Moisture: <10%",
      "Ash: <3%",
      "Density: 1.2-1.4 g/cm³",
    ],
    image:
      "https://plus.unsplash.com/premium_photo-1663051086785-1c1c40526f6f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    usage: [
      "Power plants",
      "Industrial boilers",
      "Heating systems",
      "Co-firing applications",
    ],
  },
  {
    id: 2,
    name: "Rice Husk Briquettes",
    description:
      "Sustainable fuel solution from agricultural waste. High silica content provides excellent burning characteristics.",
    specifications: [
      "Calorific Value: 3800-4200 kcal/kg",
      "Moisture: <12%",
      "Ash: 15-20%",
      "Density: 1.1-1.3 g/cm³",
    ],
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop",
    usage: [
      "Food processing",
      "Textile industry",
      "Drying applications",
      "Steam generation",
    ],
  },
  {
    id: 3,
    name: "Sugarcane Bagasse Briquettes",
    description:
      "Renewable energy source from sugar production byproduct. Consistent quality with excellent combustion properties.",
    specifications: [
      "Calorific Value: 4000-4400 kcal/kg",
      "Moisture: <10%",
      "Ash: 2-4%",
      "Density: 1.2-1.4 g/cm³",
    ],
    image:
      "https://images.unsplash.com/photo-1585155113372-6c1808141bf3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    usage: [
      "Sugar refineries",
      "Paper mills",
      "Commercial heating",
      "Energy plants",
    ],
  },
  {
    id: 4,
    name: "Coconut Shell Briquettes",
    description:
      "Premium hardwood alternative with exceptional burn time and heat output. Eco-friendly and sustainable.",
    specifications: [
      "Calorific Value: 5000-5500 kcal/kg",
      "Moisture: <8%",
      "Ash: <1.5%",
      "Density: 1.3-1.5 g/cm³",
    ],
    image:
      "https://images.unsplash.com/photo-1666218695251-c3a76e5a3cb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    usage: [
      "Metallurgy",
      "Food industry",
      "Barbecue industry",
      "Specialty applications",
    ],
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <SectionTitle title="Our Products" subtitle="Premium Briquette Range" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white">
                    {product.name}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-slate-600 mb-6">{product.description}</p>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center">
                      <svg
                        className="w-5 h-5 text-amber-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                        />
                      </svg>
                      Specifications
                    </h4>
                    <ul className="space-y-1 pl-7">
                      {product.specifications.map((spec, idx) => (
                        <li key={idx} className="text-sm text-slate-600">
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center">
                      <svg
                        className="w-5 h-5 text-amber-500 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        />
                      </svg>
                      Applications
                    </h4>
                    <ul className="space-y-1 pl-7">
                      {product.usage.map((use, idx) => (
                        <li key={idx} className="text-sm text-slate-600">
                          {use}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-200">
                  <button className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors duration-300 flex items-center justify-center group-hover:bg-amber-500">
                    <span>Request Price Inquiry</span>
                    <svg
                      className="w-5 h-5 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
