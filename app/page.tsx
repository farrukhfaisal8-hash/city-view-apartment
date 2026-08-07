import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Apartments from "./components/Apartments";
import Amenities from "./components/Amenities";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Apartments />
      <Amenities />
      <Gallery />
      <Location />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  );
}