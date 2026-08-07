export default function Location() {
  return (
    <section
      id="location"
      className="py-20 sm:py-24 bg-slate-900 px-4 sm:px-6"
    >
      <div
        className="max-w-6xl mx-auto fade-up"
        data-aos="fade-up"
      >

        <p className="text-yellow-400 uppercase tracking-[3px] sm:tracking-[4px] text-center text-sm">
          Location
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mt-4">
          Prime <span className="gold-gradient">Location</span>
        </h2>

        <p className="text-gray-400 text-center mt-5 sm:mt-6 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
          Our luxury apartments are located in{" "}
          <strong>Scheme 33, Karachi</strong>, providing quick access to
          the Super Highway, universities, hospitals, shopping malls and
          other essential facilities.
        </p>

        {/* Google Map */}
        <div className="mt-8 sm:mt-12 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-700 shadow-2xl">
          <iframe
            src="https://maps.google.com/maps?q=Scheme%2033%20Karachi&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-[350px] sm:h-[450px] md:h-[500px]"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>

        {/* Location Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">

          {/* Address */}
          <div className="bg-slate-800 p-5 sm:p-6 rounded-2xl text-center border border-slate-700 hover:border-yellow-400 transition">
            <h3 className="text-yellow-400 text-lg sm:text-xl font-bold">
              📍 Address
            </h3>

            <p className="text-gray-300 mt-3 text-sm sm:text-base">
              Scheme 33, Karachi, Pakistan
            </p>
          </div>

          {/* Phone */}
          <div className="bg-slate-800 p-5 sm:p-6 rounded-2xl text-center border border-slate-700 hover:border-yellow-400 transition">
            <h3 className="text-yellow-400 text-lg sm:text-xl font-bold">
              📞 Phone
            </h3>

            <p className="text-gray-300 mt-3 text-sm sm:text-base">
              +92 319 1809939
            </p>
          </div>

          {/* Office Hours */}
          <div className="bg-slate-800 p-5 sm:p-6 rounded-2xl text-center border border-slate-700 hover:border-yellow-400 transition">
            <h3 className="text-yellow-400 text-lg sm:text-xl font-bold">
              🕒 Office Hours
            </h3>

            <p className="text-gray-300 mt-3 text-sm sm:text-base">
              Mon - Sat
              <br />
              10:00 AM - 7:00 PM
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}