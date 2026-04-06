import duplex from "../assets/Ikoyi_Duplex.jpeg";

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <section className="bg-blue-950 py-20 px-6 h-120 flex place-items-center">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our Journey
          </h1>
          <p className="text-white text-lg max-w-2xl mx-auto">
            Redefining the way you find your forever home through transparency,
            innovation, and a deep understanding of modern living.
          </p>
        </div>
      </section>

      {/* Main Content: Image & Text Grid */}
      <section className="max-w-7xl mx-auto py-16 px-6 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual Element - A placeholder for a real estate image */}
          <div className="relative h-75 sm:h-112.5 bg-slate-300 rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center text-slate-500 font-medium italic">
              <img src={duplex} alt="" />
            </div>
            {/* Decorative accent */}
            <div className="absolute bottom-4 right-4 bg-blue-700 p-6 rounded-lg hidden sm:block">
              <p className="text-white font-bold text-2xl">10+ Years</p>
              <p className="text-blue-100 text-sm">of Market Excellence</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              We don't just sell houses, we find your{" "}
              <span className="text-blue-700">peace of mind.</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded in 2014, our agency started with a simple observation: the
              process of buying a home was too complicated. We decided to bridge
              the gap between ambitious dreams and realistic investments.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our team consists of industry veterans and local experts who
              believe that every client deserves a personalized experience,
              whether they're buying their first studio or a luxury estate.
            </p>

            <div className="pt-4">
              <button className="bg-blue-950 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-md">
                Meet our Team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-slate-200 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-950">2,500+</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">
                Homes Sold
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-950">4.9/5</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">
                Client Rating
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-950">120+</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">
                Expert Agents
              </p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-950">15</p>
              <p className="text-slate-500 text-sm uppercase tracking-widest mt-2">
                Cities Covered
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h3 className="text-3xl font-bold text-center mb-12">
          Our Core Values
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Transparency",
              desc: "No hidden fees, no fine print. Just honest advice.",
            },
            {
              title: "Innovation",
              desc: "Using AI and virtual tours to streamline your search.",
            },
            {
              title: "Commitment",
              desc: "We stay with you from the first tour to the final key.",
            },
          ].map((value, index) => (
            <div
              key={index}
              className=" bg-slate-800 p-8 rounded-xl hover:bg-slate-900 hover:shadow-lg transition-all border border-transparent hover:border-blue-100"
            >
              <h4 className="text-xl font-bold text-white mb-3">
                {value.title}
              </h4>
              <p className="text-white">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
