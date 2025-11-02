import React from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Isabel M.",
    quote: "LuxeCart's pieces feel bespoke. The packaging alone felt like an experience.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Oliver K.",
    quote: "Skincare that actually shows results — minimal ingredients, maximum effect.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Maya S.",
    quote: "Fast delivery and the quality is next level. Worth every penny.",
    avatar: "https://randomuser.me/api/portraits/women/52.jpg",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">Loved by customers</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow"
            >
              <div className="flex items-start gap-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-gray-700 italic">“{r.quote}”</p>
                  <div className="mt-3 text-sm font-semibold text-gray-900">{r.name}</div>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
 