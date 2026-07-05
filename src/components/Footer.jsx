import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden text-white bg-gradient-to-b from-blue-700 to-blue-900">
      {/* Decorative animated blob */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0.5 }}
        animate={{ scale: 1.1, opacity: 0.7 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-0 left-0 rounded-full w-96 h-96 bg-blue-500/30 blur-3xl"
      />

      <div className="relative z-10 grid gap-12 px-6 mx-auto max-w-7xl md:grid-cols-5">
        {/* Company Info */}
        <div>
          <h3 className="mb-4 text-xl font-bold">Gemini</h3>
          <p className="text-sm text-white/80">
            Your trusted partner for overseas employment and travel services.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-4 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About</a></li>
            <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
            <li><a href="#jobs" className="hover:text-yellow-300">Jobs</a></li>
            <li><a href="#countries" className="hover:text-yellow-300">Countries</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-4 font-semibold">Services</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Overseas Employment</li>
            <li>Visa Clearance</li>
            <li>Passport Services</li>
            <li>Air Ticket Booking</li>
            <li>Travel Insurance</li>
          </ul>
        </div>

        {/* Countries */}
        <div>
          <h4 className="mb-4 font-semibold">Countries</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Qatar</li>
            <li>UAE</li>
            <li>Saudi Arabia</li>
            <li>Oman</li>
            <li>Kuwait</li>
            <li>Bahrain</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="mb-4 font-semibold">Newsletter</h4>
          <p className="mb-4 text-sm text-white/80">Subscribe for updates and job alerts.</p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 text-black rounded-l-xl focus:outline-none"
            />
            <button className="px-4 py-2 text-black bg-yellow-400 rounded-r-xl hover:bg-yellow-500">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Social Icons */}
      <div className="relative z-10 flex justify-center mt-12 space-x-6">
        {[FaFacebook, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp].map((Icon, i) => (
          <motion.a
            key={i}
            href="#"
            whileHover={{ scale: 1.2, rotate: 5 }}
            className="text-2xl text-white transition hover:text-yellow-300"
          >
            <Icon />
          </motion.a>
        ))}
      </div>

      {/* Copyright */}
      <div className="relative z-10 mt-8 text-sm text-center text-white/70">
        © 2026 Gemini. All rights reserved.
      </div>
    </footer>
  );
}
