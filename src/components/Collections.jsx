import React from "react";
import { motion } from "framer-motion";
import Collection1 from "../assets/images/one.jpg"
import Collection2 from "../assets/images/Two.jpg"
import Collection3 from "../assets/images/three.jpg"

const cols = [
  { title: "Skincare Rituals", img: Collection1 },
  { title: "Evening Wear", img: Collection2},
  { title: "Essentials", img: Collection3 },
];

export default function Collections() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Collections</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cols.map((c, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="relative block overflow-hidden rounded-2xl shadow-lg bg-white"
            >
              <img src={c.img} alt={c.title} className="w-full h-60 object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent flex items-end p-6">
                <h3 className="text-white text-lg font-semibold">{c.title}</h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
