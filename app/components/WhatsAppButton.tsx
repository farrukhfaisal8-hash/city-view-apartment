export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/923191809939?text=Hello%2C%20I%20am%20interested%20in%20City%20View%20Apartment.%20I%20would%20like%20to%20book%20a%20visit."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-4 sm:right-6 z-[100] bg-green-500 hover:bg-green-600 rounded-full w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.6)] hover:shadow-[0_0_40px_rgba(34,197,94,0.9)] hover:scale-110 transition-all duration-300 animate-pulse"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
        alt="WhatsApp"
        className="w-8 h-8 sm:w-9 sm:h-9"
      />

      <span className="absolute right-16 sm:right-20 bg-slate-900 text-white text-xs sm:text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
        Chat on WhatsApp
      </span>
    </a>
  );
}