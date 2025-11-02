import React from "react";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section id="newsletter" className="py-16 bg-linear-to-r from-pink-50 via-white to-pink-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xl font-semibold text-gray-900 mb-3"
        >
          Join our private list
        </motion.h3>
        <p className="text-gray-600 mb-6">
          Early access to drops, exclusive gifts, and behind-the-scenes stories. Minimal emails.
        </p>

        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Your email"
            className="px-4 py-3 rounded-full border border-gray-200 w-full sm:w-auto sm:flex-1"
          />
          <button className="px-6 py-3 rounded-full bg-gray-900 text-white shadow">
            Subscribe
          </button>
        </motion.form>
      </div>
    </section>
  );
}
