// import React from "react";
// import { motion } from "framer-motion";

// export default function TrustedCompanies() {
//   const logos = ["Qatar Airways", "Emirates", "Etihad", "Saudi Airlines", "Aramco", "Nakheel",];

//   return (
//     <section className="py-16 bg-gray-50">
//       <h2 className="mb-8 text-2xl font-bold text-center">Trusted by Leading Companies</h2>
//       <motion.div
//         initial={{ x: "100%" }}
//         animate={{ x: "-100%" }}
//         transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
//         className="flex space-x-12 whitespace-nowrap"
//       >
//         {logos.map((logo, i) => (
//           <div
//             key={i}
//             className="px-6 py-4 font-semibold text-gray-600 bg-white shadow-md rounded-xl"
//           >
//             {logo}
//           </div>
//         ))}
//       </motion.div>
//     </section>
//   );
// }



import React from "react";
import { motion } from "framer-motion";

export default function TrustedCompanies() {
  const logos = [
    "Qatar Airways",
    "Emirates",
    "Etihad Airways",
    "flydubai",
    "Saudia",
    "Oman Air",
    "Kuwait Airways",
    "Gulf Air",
    "Air Arabia",
    "QatarEnergy",
    "Saudi Aramco",
    "ADNOC",
    "DP World",
    "Nakheel",
    "Emaar",
    "DAMAC",
    "NEOM",
    "Mubadala",
  ];

  return (
    <section className="py-16 overflow-hidden bg-gray-50">
      <h2 className="mb-10 text-3xl font-bold text-center text-gray-800">
        Trusted by Leading Companies
      </h2>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8 w-max"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 30,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-8 py-4 transition-shadow bg-white border border-gray-100 shadow-md rounded-2xl hover:shadow-xl"
            >
              <p className="text-lg font-semibold text-gray-700 whitespace-nowrap">
                {logo}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}