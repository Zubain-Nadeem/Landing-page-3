import React from "react";
import { motion } from "framer-motion";
import CoatImage from "../assets/images/Dress-1.jpg"
import SlipImage from "../assets/images/Dress-2.jpg"
import ScrafImage from "../assets/images/Dress-3.jpg"

const products = [
  {
    id: 1,
    title: "Avenue Trench Coat",
    price: "$420",
    img: CoatImage,
  },
  {
    id: 2,
    title: "Velvet Slip Dress",
    price: "$260",
    img: SlipImage,
  },
  {
    id: 3,
    title: "Silk Scarf Set",
    price: "$95",
    img:ScrafImage,
  },
];

export default function FeaturedProducts() {
  return (
    <section id="products" className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Featured pieces</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl border border-gray-100 shadow hover:shadow-lg overflow-hidden"
            >
              <div className="aspect-4/3 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5">
                <h3 className="font-medium text-gray-900">{p.title}</h3>
                <div className="flex items-center justify-between mt-3">
                  <div className="text-gray-600 text-sm">{p.price}</div>
                  <button className="text-sm px-3 py-2 rounded-full bg-gray-900 text-white">
                    Buy
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
