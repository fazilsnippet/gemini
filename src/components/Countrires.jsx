import React from "react";
import { motion } from "framer-motion";

import uae from "../assets/uae.png";
import qatar from "../assets/qatar.png";
import saudi from "../assets/saudi-arabia.png";
import oman from "../assets/oman.png";
import kuwait from "../assets/kuwait.png";
import bahrain from "../assets/bahrain.png";
import singapore from "../assets/singapore.png";
import malaysia from "../assets/malaysia.png";

const countries = [
  {
    name: "Qatar",
    logo: qatar,
  },
  {
    name: "UAE",
    logo: uae,
  },
  {
    name: "Saudi Arabia",
    logo: saudi,
  },
  {
    name: "Oman",
    logo: oman,
  },
  {
    name: "Kuwait",
    logo: kuwait,
  },
  {
    name: "Bahrain",
    logo: bahrain,
  },
  {
    name: "Malaysia",
    logo: malaysia,
  },
  {
    name: "Singapore",
    logo: singapore,
  },
];

export default function Countries() {
  return (
    <section id="countries" className="py-16 bg-white sm:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-3xl font-bold text-center text-gray-800 sm:text-4xl"
        >
          Countries We Serve
        </motion.h2>

        {/* Countries Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-8">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
                scale: 1.04,
              }}
              whileTap={{ scale: 0.97 }}
              className="flex flex-col items-center justify-center p-6 transition border border-gray-100 shadow-md rounded-2xl bg-gray-50 hover:border-blue-200 hover:bg-blue-50 hover:shadow-xl"
            >
              <img
                src={country.logo}
                alt={country.name}
                className="object-contain w-16 h-16 mb-4"
              />

              <h3 className="text-sm font-semibold text-center text-gray-800 sm:text-base lg:text-lg">
                {country.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}