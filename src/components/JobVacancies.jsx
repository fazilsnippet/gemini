import React from "react";
import { motion } from "framer-motion";
import nurse from "../assets/nurse.png";
import electrician from "../assets/electrician.png";
import driver from "../assets/driver.png";
import { MapPin, DollarSign, ArrowRight } from "lucide-react";

const jobs = [
  {
    title: "Electrician",
    country: "Qatar",
    salary: "$1200",
    experience: "2+ Years",
    education: "ITI / Diploma",
    food: "Free",
    transport: "Free",
    hours: "8 + OT",
    deadline: "30 Jul 2026",
    image: electrician,
  },
  {
    title: "Nurse",
    country: "UAE",
    salary: "$2500",
    experience: "3+ Years",
    education: "GNM / B.Sc Nursing",
    food: "Allowance",
    transport: "Free",
    hours: "8 Hours",
    deadline: "15 Aug 2026",
    image: nurse,
  },
  {
    title: "Driver",
    country: "Saudi Arabia",
    salary: "$1000",
    experience: "2+ Years",
    education: "High School",
    food: "Free",
    transport: "Free",
    hours: "10 Hours",
    deadline: "05 Aug 2026",
    image: driver,
  },
];

export default function JobVacancies() {
  return (
    <section id="jobs" className="py-16 bg-gray-50 sm:py-20">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-3xl font-bold text-center text-gray-800 sm:text-4xl"
        >
          Latest Job Vacancies
        </motion.h2>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, i) => (
      <motion.div
  key={i}
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay: i * 0.15 }}
  whileHover={{ y: -8 }}
  className="overflow-hidden transition-all bg-white shadow-lg rounded-2xl hover:shadow-2xl"
>
  {/* Image */}
  <div className="overflow-hidden h-60">
    <img
      src={job.image}
      alt={job.title}
      className="object-cover w-full h-full transition duration-500 hover:scale-110"
    />
  </div>

  {/* Content */}
  <div className="p-6">

    {/* Main Information */}
    <h3 className="text-2xl font-bold text-gray-800">
      {job.title}
    </h3>

    <div className="flex items-center mt-2 text-lg font-semibold text-blue-600">
      <MapPin size={18} className="mr-2" />
      {job.country}
    </div>

    <div className="flex items-center mt-2 text-xl font-bold text-green-600">
      <DollarSign size={20} className="mr-2" />
      {job.salary}/Month
    </div>

    {/* Divider */}
    <div className="my-5 border-t"></div>

    {/* Small Information */}
    <div className="space-y-2 text-sm text-gray-600">

      <div className="flex justify-between">
        <span>Experience</span>
        <span className="font-medium">{job.experience}</span>
      </div>

      <div className="flex justify-between">
        <span>Education</span>
        <span className="font-medium">{job.education}</span>
      </div>

      <div className="flex justify-between">
        <span>Food</span>
        <span className="font-medium">{job.food}</span>
      </div>

      <div className="flex justify-between">
        <span>Transport</span>
        <span className="font-medium">{job.transport}</span>
      </div>

      <div className="flex justify-between">
        <span>Working Hours</span>
        <span className="font-medium">{job.hours}</span>
      </div>

      <div className="flex justify-between">
        <span>Deadline</span>
        <span className="font-medium text-red-500">
          {job.deadline}
        </span>
      </div>

    </div>

    {/* Button */}
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="flex items-center justify-center w-full gap-2 py-3 mt-6 font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-700"
    >
      Apply Now
      <ArrowRight size={18} />
    </motion.button>

  </div>
</motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}