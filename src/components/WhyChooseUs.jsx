
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Clock, Globe } from "lucide-react";
import whychoose from "../assets/whychoose.png";

const reasons = [
  { icon: <ShieldCheck />, text: "Licensed Agency" },
  { icon: <Users />, text: "Experienced Team" },
  { icon: <Clock />, text: "Fast Documentation" },
  { icon: <Globe />, text: "Global Network" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50 sm:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="relative overflow-hidden shadow-2xl rounded-3xl"
          >
            <img
              src={whychoose}
              alt="Why Choose Us"
              className="h-72 sm:h-96 lg:h-[520px] w-full object-cover transition duration-500 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 via-transparent to-blue-500/20" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8 text-3xl font-bold text-center text-gray-800 sm:text-4xl lg:text-left"
            >
              Why Choose Us
            </motion.h2>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                  whileHover={{
                    x: 6,
                  }}
                  className="flex items-center gap-4 p-5 transition-all bg-white shadow-md rounded-2xl hover:shadow-xl"
                >
                  <div className="flex items-center justify-center flex-shrink-0 w-12 h-12 text-blue-600 bg-blue-100 rounded-full">
                    {reason.icon}
                  </div>

                  <h3 className="text-base font-semibold text-gray-800 sm:text-lg">
                    {reason.text}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
