import ikoyi_house from "../assets/Ikoyi_Duplex.jpeg";
import abuja_house from "../assets/4_Bedroom_Abuja.jpeg";
import banana_island from "../assets/luxurious_5_bedroom.jpeg";

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      title: "Detached Duplex",
      location: "Ikoyi, Lagos",
      image: ikoyi_house,
      price: "N2,450,000",
      beds: 4,
      baths: 3,
      sqft: "3,200",
      tag: "For Rent",
    },
    {
      id: 2,
      title: "Detached 4 Bedroom Mansion",
      location: "Maitama, Abuja",
      image: abuja_house,
      price: "N4,800,000",
      beds: 4,
      baths: 4,
      sqft: "2,100",
      tag: "For Sale",
    },
    {
      id: 3,
      title: "Luxurious 5 Bedroom Mansion",
      location: "Banana Island, Lagos",
      image: banana_island,
      price: "N1,150,000",
      beds: 5,
      baths: 4,
      sqft: "4,500",
      tag: "New Construction",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-blue-700 font-bold uppercase tracking-widest text-sm">
              Our Recommendations
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
              Featured Properties
            </h2>
          </div>
          <button className="text-blue-700 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All Properties <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {properties.map((home) => (
            <div
              key={home.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <div
                  className={`w-full h-full ${home.imageColor} group-hover:scale-110 transition-transform duration-500`}
                >
                  <img src={home.image} alt="duplex" />
                </div>

                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="bg-white/90 backdrop-blur-sm text-blue-950 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                    {home.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="bg-blue-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                    {home.price}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {home.title}
                </h3>
                <p className="text-sm text-slate-400 mb-1">{home.location}</p>

                <div className="flex items-center justify-between py-4 border-t border-slate-50 text-slate-600">
                  <div className="flex items-center gap-1">
                    <span className="text-lg">🛏️</span>
                    <span className="text-sm font-medium">
                      {home.beds} Beds
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg">🛁</span>
                    <span className="text-sm font-medium">
                      {home.baths} Baths
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg">📏</span>
                    <span className="text-sm font-medium">
                      {home.sqft} sqft
                    </span>
                  </div>
                </div>

                <button className="w-full mt-2 py-3 rounded-xl border border-blue-100 text-blue-700 font-semibold group-hover:bg-blue-700 group-hover:text-white transition-all duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
