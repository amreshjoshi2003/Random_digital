"use client";
import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[200px] flex items-center justify-center text-center"
      style={{
        backgroundImage: "url('/coreteam/office-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Softer transparent red overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/30 via-red-700/25 to-red-600/30"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-4">
        <h1
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white leading-snug"
          style={{
            textShadow: "0 2px 6px rgba(0, 0, 0, 0.5)",
          }}
        >
          Meet the Minds Behind Innovation
        </h1>
      </div>
    </section>
  );
}
