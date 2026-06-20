"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  FaBolt,
  FaGlobeAmericas,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

export default function HeroWithFeatures() {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("#contact");
  };

  const features = [
    {
      icon: <FaBolt aria-label="Lightning Fast Delivery" />,
      title: "Lightning Fast",
      desc: "Experience lightning-fast custom application development and modernization backed by reliable support — built to help global enterprises accelerate digital transformation.",
    },
    {
      icon: (
        <FaGlobeAmericas aria-label="Proudly Serving Clients in India and Across the Globe." />
      ),
      title: "Proudly Serving Clients Globally",
      desc: "Proudly delivering software development, AI, and IT solutions to clients in India and across the world.",
    },
    {
      icon: <FaUsers aria-label="Expert Team" />,
      title: "Expert Team",
      desc: "Our expert team blends innovation, experience, and technology to build high-quality web, mobile, and software solutions.",
    },
  ];

  const stats = [
    "150+ Apps Delivered",
    "99% Client Satisfaction",
    "5-Star Support",
  ];

  return (
    <section
      id="hero"
      className="relative flex flex-col justify-center items-center bg-gradient-to-b from-white to-[#F9FAFB] min-h-screen text-center px-6 py-16 md:py-20 overflow-hidden"
    >
      {/* Decorative gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00A5B9]/10 via-transparent to-[#F4A300]/10 blur-3xl -z-10"></div>

      {/* Hero Header */}
      <header className="max-w-5xl mx-auto mb-14">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-[#0F172A] mb-4">
          Empower Your Business Growth with{" "}
          <span className="text-[#00A5B9]">Innovative Software</span>,{" "}
          <span className="text-[#F4A300]">AI</span> & IT Services
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-[#1E293B] mb-2">
          by{" "}
          <span className="text-[#F4A300]">Radoms</span>{" "}
          <span className="text-[#00A5B9]">Digital</span>
        </h2>

        <p className="max-w-2xl mx-auto text-base md:text-lg text-[#475569] mt-6 leading-relaxed">
          Custom application development, modernization, and ongoing support —
          delivering innovative, scalable, and affordable software solutions for
          businesses worldwide.
        </p>
      </header>

      {/* Feature Cards */}
      <section
        aria-label="Key Features"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto w-full mb-16"
      >
        {features.map((feature, idx) => (
          <article
            key={idx}
            onClick={handleRedirect}
            className="cursor-pointer bg-white border border-gray-100 hover:border-[#00A5B9]/40 shadow-md hover:shadow-2xl p-8 rounded-3xl transition-transform transform hover:-translate-y-2 hover:scale-[1.03] duration-300 group"
          >
            <div className="text-5xl mb-5 text-[#00A5B9] flex justify-center group-hover:text-[#F4A300] transition-colors duration-300">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#0F172A] group-hover:text-[#F4A300] transition-colors duration-300">
              {feature.title}
            </h3>
            <p className="text-[#4B5563] text-sm md:text-base leading-relaxed">
              {feature.desc}
            </p>
          </article>
        ))}
      </section>

      {/* CTA Button */}
      <div className="flex justify-center mb-16">
        <button
          onClick={handleRedirect}
          className="bg-gradient-to-r from-[#F4A300] to-[#FF4E50] hover:from-[#E69300] hover:to-[#E94448] text-white font-semibold py-4 px-12 rounded-full shadow-lg text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          aria-label="Book a free 30-minute strategy call"
        >
          Book Your Free 30-Minute Strategy Call
        </button>
      </div>

      {/* Stats Section */}
      <footer className="flex flex-col sm:flex-row justify-center items-center gap-4 text-[#475569] text-sm md:text-base font-medium flex-wrap">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300"
          >
            <FaCheckCircle className="text-[#00A5B9]" aria-hidden="true" />
            <span>{stat}</span>
          </div>
        ))}
      </footer>
    </section>
  );
}
