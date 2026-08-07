"use client";

import { useState, useEffect } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [apartment, setApartment] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 30000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <>
      {/* Success Notification */}
      {success && (
        <div className="fixed top-20 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-md z-[200] bg-green-500 text-white px-5 sm:px-6 py-4 rounded-xl shadow-2xl flex items-start gap-3">
          <span className="text-lg">✅</span>

          <p className="text-sm sm:text-base leading-relaxed">
            {success}
          </p>
        </div>
      )}

      <section
        id="contact"
        className="py-20 sm:py-24 bg-slate-950 px-4 sm:px-6"
      >
        <div className="max-w-5xl mx-auto fade-up">

          <p className="text-yellow-400 uppercase tracking-[3px] sm:tracking-[4px] text-center text-sm">
            Contact Us
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mt-4">
            Book Your <span className="gold-gradient">Visit</span>
          </h2>

          <p className="text-gray-400 text-center mt-5 sm:mt-6 text-sm sm:text-base">
            Fill the form and our team will contact you for apartment details.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              if (!name || !phone || !email || !apartment || !message) {
                alert("Please fill all fields.");
                return;
              }

              setLoading(true);

              const text = `🏢 New Apartment Inquiry

👤 Name: ${name}
📞 Phone: ${phone}
📧 Email: ${email}
🏢 Apartment Type: ${apartment}

📝 Message:
${message}`;

              window.open(
                `https://wa.me/923191809939?text=${encodeURIComponent(text)}`,
                "_blank"
              );

              setTimeout(() => {
                setSuccess(
                  "WhatsApp opened. Please press Send to complete your request."
                );
              }, 500);

              setTimeout(() => {
                setLoading(false);
                setName("");
                setPhone("");
                setEmail("");
                setApartment("");
                setMessage("");
              }, 1000);
            }}
            className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >

            {/* Name */}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 transition"
            />

            {/* Phone */}
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone Number"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 transition"
            />

            {/* Email */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 transition md:col-span-2"
            />

            {/* Apartment */}
            <select
              value={apartment}
              onChange={(e) => setApartment(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 transition md:col-span-2 text-gray-300"
            >
              <option value="">Select Apartment Type</option>
              <option value="3 Bedroom">3 Bedroom</option>
              <option value="4 Bedroom">4 Bedroom</option>
              <option value="5 Bedroom">5 Bedroom</option>
              <option value="Penthouse">Penthouse</option>
            </select>

            {/* Message */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              rows={5}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-5 py-4 outline-none focus:border-yellow-400 transition md:col-span-2 resize-none"
            />

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-500 text-black font-bold py-4 rounded-full hover:bg-yellow-400 transition md:col-span-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Submit Request"}
            </button>

          </form>
        </div>
      </section>
    </>
  );
}