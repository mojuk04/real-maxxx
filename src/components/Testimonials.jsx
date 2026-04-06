import React from "react";
import { Quote, Star } from "lucide-react"; // Using Lucide for icons

const testimonials = [
  {
    id: 1,
    name: "Israel Akinmoju",
    role: "First-time Homeowner",
    content:
      "The entire process was stress-free. Their team guided us through every step of purchasing our first home, making us feel confident and informed.",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1723221906960-1c5a5febc9c3?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Gbenga Adeosun",
    role: "Property Investor",
    content:
      "I've worked with many agencies, but the level of market insight provided here is unmatched. They helped me find a high-yield property in record time.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    id: 3,
    name: "Maryam Akeem",
    role: "Seller",
    content:
      "Selling my home was an emotional journey, but they handled everything with such care and professionalism. We closed above asking price!",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50 px-6 ">
      <div className="max-w-7xl mx-auto  pt-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1122] mb-4">
            What Our Clients Say
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Hear from the families and individuals who found their perfect
            spaces with us.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative"
            >
              {/* Quote Icon Decor */}
              <Quote className="absolute top-6 right-8 text-blue-100 w-12 h-12" />

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-8 relative z-10">
                "{item.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-50"
                />
                <div>
                  <h4 className="font-bold text-[#0a1122]">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
