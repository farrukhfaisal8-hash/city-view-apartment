export default function About() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="py-20 sm:py-24 bg-slate-950 px-4 sm:px-6"
      >
        <div
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-12 items-center fade-up"
          data-aos="fade-up"
        >
          {/* Text */}
          <div data-aos="fade-right">
            <p className="text-yellow-400 uppercase tracking-[3px] sm:tracking-widest text-xs sm:text-sm mb-4">
              About The Project
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Luxury Living at
              <span className="gold-gradient">
                {" "}City View Apartment
              </span>
            </h2>

            <p className="mt-5 sm:mt-6 text-gray-300 text-base sm:text-lg leading-relaxed">
              City View Apartment is a premium residential project designed
              for families who want comfort, security and modern lifestyle.
              Located in Karachi, this 10-floor building combines elegant
              architecture with spacious apartments and world-class facilities.
            </p>

            <p className="mt-4 text-gray-300 text-base sm:text-lg leading-relaxed">
              Every detail is planned to provide a peaceful environment,
              contemporary design and a lifestyle that matches your dreams.
            </p>
          </div>

          {/* Highlights Cards */}
          <div
            className="grid grid-cols-2 gap-4 sm:gap-6"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <div
              className="bg-slate-800 p-4 sm:p-6 rounded-2xl text-center hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20 transition duration-500"
              data-aos="flip-left"
              data-aos-delay="100"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
                10
              </h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                Floors Building
              </p>
            </div>

            <div
              className="bg-slate-800 p-4 sm:p-6 rounded-2xl text-center hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20 transition duration-500"
              data-aos="flip-left"
              data-aos-delay="200"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
                3-5
              </h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                Bedroom Apartments
              </p>
            </div>

            <div
              className="bg-slate-800 p-4 sm:p-6 rounded-2xl text-center hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20 transition duration-500"
              data-aos="flip-left"
              data-aos-delay="300"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
                24/7
              </h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                Security
              </p>
            </div>

            <div
              className="bg-slate-800 p-4 sm:p-6 rounded-2xl text-center hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/20 transition duration-500"
              data-aos="flip-left"
              data-aos-delay="400"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-400">
                Premium
              </h3>
              <p className="text-gray-300 mt-2 text-sm sm:text-base">
                Facilities
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}