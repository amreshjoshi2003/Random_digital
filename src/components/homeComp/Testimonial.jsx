"use client";

import { testimonials } from "@/data/home";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Tilt } from "react-tilt";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cardBackground =
  "linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))";

const FeedbackCard = ({
  testimonial,
  name,
  company,
  index,
  designation,
  image,
}) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { x: "-20%", opacity: 0 },
      {
        x: "0%",
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        delay: index * 0.1,
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [index]);

  return (
    <Tilt options={{ max: 10, scale: 1.02, speed: 300 }}>
      <div
        ref={cardRef}
        className="flex-shrink-0 w-full sm:w-[300px] md:w-[350px] xl:w-[360px] p-3 sm:p-5 rounded-2xl border border-white/30 shadow-xl backdrop-blur-xl transition-all duration-500 hover:scale-[1.03] flex flex-col justify-between bg-opacity-40"
        style={{ background: cardBackground }}
      >
        <p className="text-blue-600 font-black text-xl sm:text-3xl mb-1 sm:mb-2">
          &quot;
        </p>
        <p className="text-gray-800 text-xs sm:text-sm md:text-base font-medium mb-2 sm:mb-4 leading-snug">
          {testimonial}
        </p>
        <div className="flex items-center justify-between gap-2 mt-1">
          <div>
            <p className="text-blue-900 font-semibold text-xs sm:text-sm md:text-base">
              <span className="text-blue-500 font-bold">@</span>
              {name}
            </p>
            <p className="text-gray-600 text-[10px] sm:text-xs md:text-sm mt-0.5">
              {designation} of {company}
            </p>
          </div>
          <Image
            className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-white shadow"
            src={image}
            alt={name}
            width={60}
            height={60}
          />
        </div>
      </div>
    </Tilt>
  );
};

const Testimonial = () => {
  return (
    <section
      className="w-full min-h-[60vh] px-2 sm:px-6 lg:px-10 py-4 sm:py-16 flex items-center justify-center"
      style={{
        background: "linear-gradient(135deg, #E0F7FA, #E1F5FE, #F3E5F5)",
      }}
    >
      <div className="w-full max-w-[1300px] mx-auto">
        <h2 className="text-center font-black text-lg sm:text-4xl md:text-5xl text-blue-800 mb-4 sm:mb-16 drop-shadow-md leading-tight">
          Testimonials
        </h2>

        {/* ✅ Always 3 cards per row on laptop and desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <FeedbackCard
              key={testimonial.name}
              index={index}
              {...testimonial}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
