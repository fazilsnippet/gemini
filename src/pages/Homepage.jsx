import React from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import TrustedCompanies from "../components/TrustedCompanies.jsx";
import Services from "../components/Services.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import Countries from "../components/Countrires.jsx";
import JobVacancies from "../components/JobVacancies.jsx";
import Testimonials from "../components/Testimonials.jsx";
import CTASection from "../components/CTASection.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <div className="w-full text-gray-900 bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <Services />
        <WhyChooseUs />
        <Countries />
        <JobVacancies />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
