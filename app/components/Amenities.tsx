export default function Amenities() {
  return (
    <>
      <section
        id="amenities"
        className="py-20 sm:py-24 bg-slate-900 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
            Premium <span className="gold-gradient">Amenities</span>
          </h2>

          <p className="text-gray-400 text-center mt-5 sm:mt-6 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            Everything you need for a modern, comfortable and luxurious
            lifestyle.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-14 fade-up">

            {/* Swimming Pool */}
            <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 text-center border border-slate-700 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                🏊
              </div>

              <h3 className="text-base sm:text-xl font-bold">
                Swimming Pool
              </h3>
            </div>

            {/* Modern Gym */}
            <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 text-center border border-slate-700 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                🏋️
              </div>

              <h3 className="text-base sm:text-xl font-bold">
                Modern Gym
              </h3>
            </div>

            {/* Car Parking */}
            <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 text-center border border-slate-700 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                🚗
              </div>

              <h3 className="text-base sm:text-xl font-bold">
                Car Parking
              </h3>
            </div>

            {/* Security */}
            <div className="bg-slate-800 rounded-2xl p-4 sm:p-6 text-center border border-slate-700 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20">
              <div className="text-4xl sm:text-5xl mb-3 sm:mb-4">
                🛡️
              </div>

              <h3 className="text-base sm:text-xl font-bold">
                24/7 Security
              </h3>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}