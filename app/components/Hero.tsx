export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-20 bg-cover bg-center flex flex-col justify-center items-center text-center px-4 sm:px-6 relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 hero-overlay"></div>

      {/* Content */}
      <div
        className="relative z-10 w-full max-w-5xl fade-up"
        data-aos="fade-up"
      >
        <p className="text-yellow-400 uppercase tracking-[3px] sm:tracking-[5px] text-xs sm:text-sm mb-4 sm:mb-5">
          Luxury Living Karachi
        </p>

        <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-wide leading-tight">
          <span className="gold-gradient">CITY VIEW</span>
        </h1>

        <h2 className="text-2xl sm:text-3xl md:text-4xl mt-3 sm:mt-4 font-semibold">
          Apartment
        </h2>

        <p className="max-w-3xl mx-auto mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
          Premium 10-floor residential apartments in Karachi offering
          luxury living with modern architecture, elegant interiors and
          world-class facilities.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-8 sm:mt-10">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
              10
            </h3>
            <p className="text-gray-300 text-sm sm:text-base">
              Floors
            </p>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
              3,4,5
            </h3>
            <p className="text-gray-300 text-sm sm:text-base">
              Bedroom
            </p>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
              Premium
            </h3>
            <p className="text-gray-300 text-sm sm:text-base">
              Amenities
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-400 text-black px-8 sm:px-10 py-4 rounded-full font-bold transition duration-300 shadow-lg hover:shadow-yellow-400/30"
          >
            Book a Visit
          </a>

          <a
            href="#apartments"
            className="w-full sm:w-auto border border-white hover:bg-white hover:text-black px-8 sm:px-10 py-4 rounded-full transition duration-300"
          >
            Explore Apartments
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-5 sm:bottom-8 animate-bounce text-yellow-400 text-3xl">
        ↓
      </div>
    </section>
  );
}