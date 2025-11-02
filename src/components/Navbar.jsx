import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-2xl font-serif font-semibold text-gray-900">LuxeCart</div>
          <span className="text-sm text-gray-500 hidden sm:inline">Where Style Meets Simplicity</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
          <a href="#products" className="hover:text-gray-900">Shop</a>
          <a href="#collections" className="hover:text-gray-900">Collections</a>
          <a href="#testimonials" className="hover:text-gray-900">Reviews</a>
          <a href="#newsletter" className="hover:text-gray-900">Subscribe</a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline px-4 py-2 border border-gray-200 rounded-md text-sm hover:shadow">
            Account
          </button>
          <button className="px-4 py-2 rounded-full bg-gray-900 text-white text-sm shadow-md hover:bg-black">
            Shop Now
          </button>
        </div>
      </div>
    </motion.header>
  );
}
