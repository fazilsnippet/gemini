import React from "react";
import { motion } from "framer-motion";
import {
  FaPlane,
  FaPassport,
  FaGlobe,
  FaShieldAlt,
} from "react-icons/fa";
import { MdWork } from "react-icons/md";

const services = [
  {
    icon: <MdWork />,
    title: "Overseas Employment",
  },
  {
    icon: <FaPlane />,
    title: "Air Ticket Booking",
  },
  {
    icon: <FaPassport />,
    title: "Visa Clearance",
  },
  {
    icon: <FaGlobe />,
    title: "Passport Services",
  },
  {
    icon: <FaShieldAlt />,
    title: "Document Attestation",
  },
  {
    icon: <FaGlobe />,
    title: "Travel Insurance",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-16 bg-white sm:py-20"
    >
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-3xl font-bold text-center text-gray-800 sm:text-4xl"
        >
          Our Services
        </motion.h2>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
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
              className="group flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-gray-100 bg-gradient-to-br from-blue-50 to-white p-5 sm:p-8 shadow-lg transition-all hover:border-blue-500 hover:shadow-2xl"
            >
              <div className="mb-5 text-4xl text-blue-600 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 sm:text-5xl">
                {service.icon}
              </div>

              <h3 className="text-sm font-semibold text-center text-gray-800 sm:text-lg">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}