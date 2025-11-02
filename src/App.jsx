import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProducts from "./components/Featured";
import Collections from "./components/Collections";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <Collections />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
