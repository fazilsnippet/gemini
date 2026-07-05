import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaQuoteLeft } from "react-icons/fa";

import "swiper/css";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ahmed Hassan",
      country: "Qatar",
      feedback: "Gemini helped me land my dream job abroad. Everything was handled professionally from start to finish.",
    },
    {
      name: "Priya Nair",
      country: "UAE",
      feedback: "The visa process was smooth and transparent. Highly recommended for overseas employment.",
    },
    {
      name: "Mohammed Ali",
      country: "Saudi Arabia",
      feedback: "Very supportive staff. They guided me throughout the recruitment process.",
    },
    {
      name: "Rakesh Kumar",
      country: "Oman",
      feedback: "Excellent documentation service. I received my work visa much faster than expected.",
    },
    {
      name: "Shabana",
      country: "Kuwait",
      feedback: "Professional team with excellent customer support. I am very satisfied with their service.",
    },
    {
      name: "Joseph Mathew",
      country: "Bahrain",
      feedback: "They answered all my questions and made the migration process stress-free.",
    },
    {
      name: "Naveen",
      country: "UAE",
      feedback: "The interview preparation provided by Gemini really boosted my confidence.",
    },
    {
      name: "Aisha Khan",
      country: "Qatar",
      feedback: "From passport verification to travel arrangements, everything was perfectly managed.",
    },
    {
      name: "Faisal",
      country: "Saudi Arabia",
      feedback: "Reliable agency with genuine overseas opportunities. Highly trustworthy.",
    },
    {
      name: "Sneha",
      country: "Oman",
      feedback: "I appreciate their quick response and continuous support even after I reached abroad.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container px-6 mx-auto">
        <h2 className="mb-12 text-4xl font-bold text-center text-gray-800">
          What Our Clients Say
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="max-w-3xl p-10 mx-auto text-center transition-all duration-300 border border-blue-100 shadow-xl rounded-3xl bg-white/80 backdrop-blur-lg hover:shadow-2xl">
                <FaQuoteLeft className="mx-auto mb-6 text-4xl text-blue-600 opacity-30" />

                <p className="text-lg italic leading-8 text-gray-600">
                  "{t.feedback}"
                </p>

                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-800">
                    {t.name}
                  </h3>

                  <p className="text-blue-600">{t.country}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}