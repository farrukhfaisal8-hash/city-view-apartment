export default function Testimonials() {
  const reviews = [
    {
      name: "Ali Khan",
      text: "Excellent location and premium quality apartments. Highly recommended!",
    },
    {
      name: "Sara Ahmed",
      text: "Very professional team. Booking process was smooth and easy.",
    },
    {
      name: "Usman Malik",
      text: "Modern design, secure environment and great investment opportunity.",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-slate-950 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        <p className="text-yellow-400 uppercase tracking-[3px] sm:tracking-[4px] text-center text-sm">
          Testimonials
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mt-4">
          What Our <span className="gold-gradient">Clients Say</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 mt-10 sm:mt-16">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-700 rounded-3xl p-5 sm:p-8 hover:border-yellow-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-yellow-500/10 transition duration-300"
            >
              <div className="text-yellow-400 text-xl sm:text-2xl mb-4">
                ★★★★★
              </div>

              <p className="text-gray-300 leading-7 text-sm sm:text-base">
                "{review.text}"
              </p>

              <h3 className="mt-5 sm:mt-6 font-bold text-lg sm:text-xl">
                {review.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}