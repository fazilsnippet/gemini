import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X } from "lucide-react";
import { BsGlobeAmericas } from "react-icons/bs";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Jobs", href: "#jobs" },
  { name: "Countries", href: "#countries" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
const menuRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);
useEffect(() => {
  function handleClickOutside(event) {
    if (
      mobileMenu &&
      menuRef.current &&
      !menuRef.current.contains(event.target)
    ) {
      setMobileMenu(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  document.addEventListener("touchstart", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
    document.removeEventListener("touchstart", handleClickOutside);
  };
}, [mobileMenu]);

 return (
  <motion.header
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{
      duration: 0.7,
      ease: "easeOut",
    }}
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? "bg-white/80 backdrop-blur-lg shadow-lg"
        : "bg-transparent"
    }`}
  >
    <div className="relative px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-20">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.03 }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <BsGlobeAmericas className="text-3xl text-blue-600 sm:text-4xl" />
          </motion.div>

          <h1 className="text-2xl font-extrabold tracking-tight text-blue-700 sm:text-3xl">
            Gemini
          </h1>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="items-center hidden gap-2 lg:flex">
          {links.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
              }}
              className="relative px-4 py-2 font-medium transition-colors rounded-xl text-slate-700 hover:text-blue-600"
            >
              {link.name}
              <span className="absolute left-1/2 bottom-1 h-[2px] w-0 -translate-x-1/2 bg-blue-600 transition-all duration-300 hover:w-3/4"></span>
            </motion.a>
          ))}
        </nav>

        {/* Desktop Right Side */}
        <div className="items-center hidden gap-4 lg:flex">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Search className="w-5 h-5 text-blue-700 cursor-pointer" />
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Call Us
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 bg-yellow-400 text-black rounded-xl shadow-md hover:bg-yellow-500 transition"
          >
            Contact
          </motion.button>
        </div>

        {/* Mobile */}
        <div ref={menuRef} className="relative lg:hidden">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-blue-700 cursor-pointer" />

            <button onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? (
                <X className="text-blue-700 w-7 h-7" />
              ) : (
                <Menu className="text-blue-700 w-7 h-7" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {mobileMenu && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.25 }}
                className="absolute right-0 mt-4 overflow-hidden bg-white border shadow-2xl w-72 rounded-2xl"
              >
                <div className="flex flex-col p-4 space-y-2">
                  {links.map((link) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setMobileMenu(false)}
                      className="px-4 py-3 font-medium text-gray-700 transition rounded-lg hover:bg-blue-50 hover:text-blue-600"
                    >
                      {link.name}
                    </motion.a>
                  ))}

                  <div className="pt-3 space-y-3">
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      className="w-full py-3 text-white bg-blue-600 shadow-md rounded-xl hover:bg-blue-700"
                    >
                      Call Us
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      className="w-full py-3 text-black bg-yellow-400 shadow-md rounded-xl hover:bg-yellow-500"
                    >
                      Contact
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  </motion.header>
);
}