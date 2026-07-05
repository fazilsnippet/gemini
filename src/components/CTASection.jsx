import React from "react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-20 overflow-hidden text-center text-white bg-gradient-to-r from-blue-600 to-sky-500">
      {/* Animated background blobs */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0.6 }}
        animate={{ scale: 1.1, opacity: 1 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
        className="absolute rounded-full top-10 left-20 w-72 h-72 bg-blue-400/40 blur-3xl"
      />
      <motion.div
        initial={{ scale: 1.1, opacity: 0.6 }}
        animate={{ scale: 0.9, opacity: 1 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        className="absolute rounded-full bottom-10 right-20 w-96 h-96 bg-sky-300/40 blur-3xl"
      />

      {/* CTA Content */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-4xl font-extrabold md:text-5xl"
      >
        Start Your International Career Today
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 flex justify-center gap-6 mt-8"
      >
        <button className="px-6 py-3 font-semibold text-blue-700 transition bg-white shadow-lg rounded-2xl hover:scale-105">
          Contact Us
        </button>
        <button className="px-6 py-3 font-semibold text-black transition bg-yellow-400 shadow-lg rounded-2xl hover:scale-105">
          Apply Now
        </button>
      </motion.div>
    </section>
  );
}
