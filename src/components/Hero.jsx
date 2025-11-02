import React from "react";
import { motion } from "framer-motion";
import Sreum from "../assets/images/sreum.jpg"
import Top from "../assets/images/top.jpg"
import HeroImage2 from "../assets/images/hero-2.jpg"

export default function Hero() {
  return (
    <section className="pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-6 grid gap-12 lg:grid-cols-2 items-center">
        {/* Left */}
        <motion.div
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="inline-block px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-semibold">
            New Collection
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-gray-900">
            Luxe pieces. Clean formulas. <span className="text-pink-600">Made to last.</span>
          </h1>

          <p className="text-gray-600 max-w-xl">
            Handpicked fashion and skincare, crafted for the modern wardrobe and the elevated routine.
            Minimal design, lasting quality — discover pieces and rituals that feel like luxury.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button className="px-6 py-3 rounded-full bg-gray-900 text-white shadow hover:scale-[1.02] transition">
              Shop the Edit
            </button>
            <button className="px-6 py-3 rounded-full border border-gray-200 text-gray-800 hover:bg-gray-50 transition">
              Discover Skincare
            </button>
          </div>

          <div className="flex gap-4 text-xs text-gray-500 mt-4">
            <div>Free shipping over $150</div>
            <div>•</div>
            <div>30-day returns</div>
            <div>•</div>
            <div>Ethically sourced</div>
          </div>
        </motion.div>

        {/* Right - Product / Skincare hero images */}
        <motion.div
          initial={{ x: 30, opacity: 0, scale: 0.98 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-3xl shadow-xl overflow-hidden">
            <img
              src={HeroImage2}
              alt="luxury fashion & skincare"
              className="w-full h-[420px] object-cover sm:h-[520px]"
            />
          </div>

          {/* floating product cards */}
          <div className="absolute -left-6 -bottom-8 hidden md:block">
            <div className="bg-white rounded-2xl p-4 w-56 shadow-2xl border border-gray-100">
              <div className="flex items-center gap-3">
                <img
                  src={Top}
                  alt="product"
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <div className="text-sm font-semibold">Velour Silk Top</div>
                  <div className="text-xs text-gray-500">$190</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 -top-8 hidden md:block">
            <div className="bg-white rounded-2xl p-4 w-56 shadow-2xl border border-gray-100">
              <div className="flex items-center gap-3">
                <img
                  src={Sreum}
                  alt="skincare"
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <div className="text-sm font-semibold">Renew Serum</div>
                  <div className="text-xs text-gray-500">$68</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
