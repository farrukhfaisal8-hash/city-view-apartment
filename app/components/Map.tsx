"use client";

export default function Map() {
  return (
    <section id="location" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-yellow-400 uppercase tracking-[4px] text-center">
          Our Location
        </p>

        <h2 className="text-5xl font-bold text-center mt-4">
          Visit <span className="gold-gradient">Us</span>
        </h2>

        <p className="text-gray-400 text-center mt-6 mb-10">
          Scheme 33, Karachi, Pakistan
        </p>

        <div className="overflow-hidden rounded-3xl shadow-2xl border border-slate-700">
          <iframe
            src="https://www.google.com/maps?q=Scheme+33+Karachi&output=embed"
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
    </section>
  );
}