"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/90 backdrop-blur-md border-b border-gray-800">

      <div className="max-w-7xl mx-auto grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-yellow-400 text-2xl mr-3"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>

        {/* Logo */}
<div className="min-w-0 pr-2">
            <h1 className="text-sm sm:text-xl md:text-2xl font-bold text-yellow-400 truncate">
            City View Apartment
          </h1>
        </div>

        {/* Desktop Menu */}
<ul className="hidden md:flex items-center justify-center gap-8 text-gray-200 font-semibold">
          <li>
            <a
              href="#home"
              className="hover:text-yellow-400 transition"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#apartments"
              className="hover:text-yellow-400 transition"
            >
              Apartments
            </a>
          </li>

          <li>
            <a
              href="#amenities"
              className="hover:text-yellow-400 transition"
            >
              Amenities
            </a>
          </li>

          <li>
            <a
              href="#gallery"
              className="hover:text-yellow-400 transition"
            >
              Gallery
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-yellow-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Book Visit */}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="justify-self-end bg-yellow-400 text-black px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm md:text-base font-semibold hover:bg-yellow-300 transition whitespace-nowrap"
        >
          Book Visit
        </a>

        {/* Mobile Menu */}
        {open && (
          <div className="absolute top-full left-0 w-full bg-slate-950 border-t border-gray-800 shadow-xl md:hidden">

            <a
              onClick={() => setOpen(false)}
              href="#home"
              className="block px-6 py-4 text-white hover:bg-slate-900 hover:text-yellow-400 transition"
            >
              Home
            </a>

            <a
              onClick={() => setOpen(false)}
              href="#apartments"
              className="block px-6 py-4 text-white hover:bg-slate-900 hover:text-yellow-400 transition"
            >
              Apartments
            </a>

            <a
              onClick={() => setOpen(false)}
              href="#amenities"
              className="block px-6 py-4 text-white hover:bg-slate-900 hover:text-yellow-400 transition"
            >
              Amenities
            </a>

            <a
              onClick={() => setOpen(false)}
              href="#gallery"
              className="block px-6 py-4 text-white hover:bg-slate-900 hover:text-yellow-400 transition"
            >
              Gallery
            </a>

            <a
              onClick={() => setOpen(false)}
              href="#contact"
              className="block px-6 py-4 text-white hover:bg-slate-900 hover:text-yellow-400 transition"
            >
              Contact
            </a>

          </div>
        )}

      </div>

    </nav>
  );
}