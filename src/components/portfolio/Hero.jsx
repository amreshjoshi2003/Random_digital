"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        toggleActions: "play none none reset",
      },
    });

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8 }
    )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.4"
      );
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white transition-colors duration-500"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-green-500/10 blur-[120px]" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute top-1/3 left-1/3 w-48 h-48 rounded-full bg-green-400/5 blur-[90px]" />
      </div>

      {/* Content */}
      <div className="z-10 text-center px-4">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white drop-shadow-lg"
        >
          <span className="text-cyan-400">Innovate.</span>{" "}
          <span className="text-white">Develop.</span>{" "}
          <span className="text-green-400">Excel.</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10"
        >
          We craft cutting-edge software solutions to transform businesses and fuel digital growth.
        </p>

        <div
          ref={buttonRef}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="#projects">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 hover:shadow-xl duration-300 w-full sm:w-auto">
              View Projects
            </button>
          </Link>

          <Link href="/contact">
            <button className="bg-transparent border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 hover:shadow-lg duration-300 w-full sm:w-auto">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
