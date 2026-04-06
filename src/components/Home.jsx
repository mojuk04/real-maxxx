import FeaturedProperties from "./FeaturedProperties";
const Home = () => {
  return (
    <>
      <section className="home-section h-[90vh] flex items-center justify-center bg-slate-900">
        <section className="intro w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="flex flex-col items-center justify-center text-center text-white space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight max-w-4xl">
              Explore homes that fit your dreams
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora
              earum consectetur, eligendi modi eveniet cumque, quidem rerum
              error quam laborum corrupti, molestias obcaecati minima cum
              similique delectus a quas!
            </p>

            <div className="flex sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-blue-700 hover:bg-blue-600 transition-colors px-8 py-3 font-medium rounded-lg cursor-pointer">
                Contact us
              </button>
              <button className="w-full sm:w-auto px-8 py-3 rounded-lg border border-white hover:border-white transition-colors cursor-pointer">
                Explore more
              </button>
            </div>
          </div>
        </section>
      </section>
      <FeaturedProperties />
    </>
  );
};

export default Home;
