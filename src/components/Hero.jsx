import { motion, useScroll, useTransform } from "framer-motion";
import { FaPlane } from "react-icons/fa";
import { Globe } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const planeY = useTransform(scrollY, [0, 600], [0, 300]);
  const planeRotate = useTransform(scrollY, [0, 600], [0, 360]);

  return (
    <section className="relative flex items-center justify-center h-screen overflow-hidden bg-gradient-to-b from-blue-600 via-sky-500 to-white">
      {/* Animated Background Airplane */}
      <motion.div
        style={{ y: planeY, rotate: planeRotate }}
        className="absolute text-[200px] text-white opacity-20"
      >
        <FaPlane />
      </motion.div>

      {/* Floating Globe */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 20 }}
        transition={{ repeat: Infinity, duration: 4, repeatType: "reverse" }}
        className="absolute text-blue-300 bottom-20 right-20 text-8xl opacity-40"
      >
        <Globe />
      </motion.div>

      {/* Hero Content */}
      <div className="max-w-3xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-extrabold leading-tight text-white md:text-6xl"
        >
          Your Trusted Partner for{" "}
          <span className="text-transparent bg-gradient-to-r from-sky-300 to-blue-700 bg-clip-text">
            Overseas Employment
          </span>{" "}
          &{" "}
          <span className="text-transparent bg-gradient-to-r from-blue-400 to-sky-600 bg-clip-text">
            Travel Services
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-lg text-white/80"
        >
          Helping professionals achieve international careers while providing complete travel solutions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex justify-center gap-6 mt-8"
        >
          <button className="px-6 py-3 font-semibold text-white transition shadow-lg rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 hover:scale-105">
            Explore Services
          </button>
          <button className="px-6 py-3 font-semibold text-blue-700 transition bg-white shadow-lg rounded-2xl hover:scale-105">
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}
