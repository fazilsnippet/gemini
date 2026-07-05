import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Testimonials() {
  const testimonials = [
    { name: "Ahmed", country: "Qatar", feedback: "Gemini helped me land my dream job abroad!" },
    { name: "Priya", country: "UAE", feedback: "Smooth visa process and excellent support." },
  ];

  return (
    <section className="py-20 bg-white">
      <h2 className="mb-12 text-3xl font-bold text-center">Testimonials</h2>
      <Swiper spaceBetween={30} slidesPerView={1} loop autoplay>
        {testimonials.map((t, i) => (
          <SwiperSlide key={i}>
            <div className="max-w-xl p-8 mx-auto text-center shadow-lg bg-white/70 backdrop-blur-md rounded-2xl">
              <p className="italic">"{t.feedback}"</p>
              <h3 className="mt-4 font-semibold">{t.name} - {t.country}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
