"use client";
import { useState } from "react";
import Modal from "./Modal";
export default function Apartments() {
  const [open, setOpen] = useState(false);
const [selectedApartment, setSelectedApartment] = useState({
  title: "",
  image: "",
  bedrooms: "",
  bathrooms: "",
});
  return (
    <>
      {/* Apartments Section */}

      <section id="apartments" className="py-24 bg-slate-950 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">

            <p className="text-yellow-400 uppercase tracking-[4px]">
              Apartments
            </p>

            <h2 className="text-5xl font-bold mt-4">
              Choose Your
              <span className="gold-gradient"> Dream Apartment</span>
            </h2>

            <p className="text-gray-400 mt-6 max-w-3xl mx-auto">
              Spacious apartments designed with modern architecture,
              elegant interiors and premium facilities for comfortable living.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-8 fade-up">


            {/* Card 1 */}

            <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-yellow-400 hover:-translate-y-3 hover:shadow-2xl hover:shadow-yellow-500/20 transition duration-500">

              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
                alt="3 Bedroom Apartment"
                className="h-64 w-full object-cover hover:scale-110 transition duration-500"
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  3 Bedroom
                </h3>

                <p className="text-gray-400 mt-4">
                  Perfect for small families with spacious living,
                  dining and modern kitchen.
                </p>

         <button
  onClick={() => {
    setSelectedApartment({
      title: "3 Bedroom Apartment",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
      bedrooms: "3 Bedrooms",
      bathrooms: "2 Bathrooms",
    });

    setOpen(true);
  }}
  className="mt-8 bg-yellow-500 text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-400 transition"
>
  View Details
</button>
              </div>

            </div>



            {/* Card 2 */}

            <div className="bg-slate-900 rounded-3xl overflow-hidden border-2 border-yellow-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-yellow-500/20 transition duration-500">

              <img
                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
                alt="4 Bedroom Apartment"
                className="h-64 w-full object-cover hover:scale-110 transition duration-500"
              />

              <div className="p-8">

                <div className="inline-block bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-bold mb-4">
                  Most Popular
                </div>

                <h3 className="text-3xl font-bold">
                  4 Bedroom
                </h3>

                <p className="text-gray-400 mt-4">
                  Luxury apartment with elegant design,
                  spacious rooms and premium lifestyle.
                </p>
<button
  onClick={() => {
    setSelectedApartment({
      title: "4 Bedroom Apartment",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80",
      bedrooms: "4 Bedrooms",
      bathrooms: "3 Bathrooms",
    });

    setOpen(true);
  }}
  className="mt-8 bg-yellow-500 text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-400 transition"
>
  View Details
</button>
              </div>
            </div>
            {/* Card 3 */}

            <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-yellow-400 hover:-translate-y-3 hover:shadow-2xl hover:shadow-yellow-500/20 transition duration-500">

              <img
                src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80"
                alt="5 Bedroom Apartment"
                className="h-64 w-full object-cover hover:scale-110 transition duration-500"
              />

              <div className="p-8">

                <h3 className="text-3xl font-bold">
                  5 Bedroom
                </h3>

                <p className="text-gray-400 mt-4">
                  Premium luxury apartment for large families
                  with maximum comfort and privacy.
                </p>

               <button
  onClick={() => {
    setSelectedApartment({
      title: "5 Bedroom Apartment",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80",
      bedrooms: "5 Bedrooms",
      bathrooms: "4 Bathrooms",
    });

    setOpen(true);
  }}
  className="mt-8 bg-yellow-500 text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-400 transition"
>
  View Details
</button>
              </div>

            </div>


          </div>

        </div>

            </section>

      <Modal
  open={open}
  onClose={() => setOpen(false)}
title={selectedApartment.title}   
>
     <img
  src={selectedApartment.image}
  alt="Apartment"
  className="w-full h-80 object-cover rounded-2xl mb-6"
/>

        <div className="grid grid-cols-2 gap-4 text-gray-300">
         <p>🛏 {selectedApartment.bedrooms}</p>
<p>🚿 {selectedApartment.bathrooms}</p>
          <p>🚗 Private Parking</p>
          <p>🏋 Gym Access</p>
          <p>🛗 High-Speed Lift</p>
          <p>🌇 City View Balcony</p>
        </div>

       <button
  onClick={() => {
    setOpen(false);

    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 200);
  }}
  className="mt-8 w-full bg-yellow-500 text-black py-4 rounded-full font-bold hover:bg-yellow-400 transition"
>
  Book Visit
</button>
      </Modal>

    </>
  );
}