export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">

        {/* Company */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold">
            <span className="gold-gradient">CITY VIEW</span>
          </h3>

          <p className="text-gray-400 mt-5 leading-7 text-sm sm:text-base">
            Premium apartments in Scheme 33, Karachi, offering luxury
            living, modern architecture, elegant interiors and excellent
            investment opportunities.
          </p>

          <a
            href="https://wa.me/923191809939"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full transition"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold text-white mb-5">
            Quick Links
          </h4>

          <ul className="space-y-3">
            <li>
              <a href="#home" className="text-gray-400 hover:text-yellow-400 transition">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="text-gray-400 hover:text-yellow-400 transition">
                About
              </a>
            </li>

            <li>
              <a href="#apartments" className="text-gray-400 hover:text-yellow-400 transition">
                Apartments
              </a>
            </li>

            <li>
              <a href="#amenities" className="text-gray-400 hover:text-yellow-400 transition">
                Amenities
              </a>
            </li>

            <li>
              <a href="#gallery" className="text-gray-400 hover:text-yellow-400 transition">
                Gallery
              </a>
            </li>

            <li>
              <a href="#location" className="text-gray-400 hover:text-yellow-400 transition">
                Location
              </a>
            </li>

            <li>
              <a href="#contact" className="text-gray-400 hover:text-yellow-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-bold text-white mb-5">
            Contact Information
          </h4>

          <div className="space-y-4 text-gray-400 text-sm sm:text-base">

            <p>📍 Scheme 33, Karachi, Pakistan</p>

            <p>📞 +92 319 1809939</p>

            <p className="break-all">
              ✉️ farrukhfasial8@gmail.com
            </p>

            <p>🕒 Mon - Sat | 10:00 AM - 7:00 PM</p>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">

          <p className="text-gray-500 text-sm">
            © 2026 City View Apartment. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm mt-3 md:mt-0">
            Designed & Developed by{" "}
            <span className="text-yellow-400">Farrukh</span> ❤️
          </p>

        </div>

      </div>

    </footer>
  );
}