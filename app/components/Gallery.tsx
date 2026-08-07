export default function Gallery() {
  return (
    <>
      <section
        id="gallery"
        className="py-20 sm:py-24 bg-slate-950 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center">
            Project <span className="gold-gradient">Gallery</span>
          </h2>

          <p className="text-gray-400 text-center mt-5 sm:mt-6 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore the elegance and modern architecture of City View Apartment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mt-10 sm:mt-14 fade-up">

            {/* Building */}
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0sVfGTsBLrG46pAGvI7YTEyIdfY3XXCYQwcLJRUvwmw&s=10"
              alt="Building"
              className="rounded-2xl h-64 sm:h-80 w-full object-cover border border-slate-700 hover:border-yellow-400 hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20"
            />

            {/* Interior */}
            <img
              src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
              alt="Interior"
              className="rounded-2xl h-64 sm:h-80 w-full object-cover border border-slate-700 hover:border-yellow-400 hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20"
            />

            {/* Apartment */}
            <img
              src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
              alt="Apartment"
              className="rounded-2xl h-64 sm:h-80 w-full object-cover border border-slate-700 hover:border-yellow-400 hover:scale-105 transition-all duration-500 hover:shadow-2xl hover:shadow-yellow-500/20"
            />

          </div>
        </div>
      </section>
    </>
  );
}