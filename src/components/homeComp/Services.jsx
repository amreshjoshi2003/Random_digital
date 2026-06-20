"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "../Button";
import { ServiceCard, servicesData } from "./ServiceCard";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const textRefs = useRef([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    textRefs.current.forEach((textRef) => {
      const words = textRef?.querySelectorAll("span");
      // Add text animation if needed
    });
  }, []);

  const splitText = (text) => {
    return text.split(" ").map((word, index) => (
      <span key={index} className="inline-block mx-1">
        {word}
      </span>
    ));
  };

  return (
    <div className="relative py-16 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm z-0 transform transition-transform duration-500 group-hover:scale-105" />

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col items-center">
        {/* Header Box */}
        <div className="text-center px-6 py-10 bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg w-full sm:max-w-3xl border border-white/20">
          <h2 className="text-[22px] sm:text-[30px] lg:text-[38px] font-bold text-white">
            {splitText("Innovating and enhancing solutions")}
          </h2>
          <p className="mt-4 text-[16px] sm:text-[20px] lg:text-[24px] text-blue-300 font-medium">
            faster than industry standards with <br /> cutting-edge processes.
          </p>
          <div className="mt-6">
            <Link href="/services">
              <Button title="Explore Services" />
            </Link>
          </div>
        </div>

        {/* Mobile View */}
        <div className="w-full sm:hidden mt-12 flex flex-col gap-6 items-center">
          {servicesData.slice(0, 1).map((service, index) => (
            <div key={index} className="w-full">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                technologies={service.technologies}
                index={index}
                url={service.url}
                className="h-full flex flex-col"
              />
            </div>
          ))}
          {/* Redirect to /services instead of showAll */}
          <Link href="/services">
            <Button title="Read More" />
          </Link>
        </div>

        {/* Desktop/Tablet View */}
        <div className="hidden sm:grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {servicesData.map((service, index) => (
            <div key={index} className="h-full">
              <ServiceCard
                icon={service.icon}
                title={service.title}
                technologies={service.technologies}
                index={index}
                url={service.url}
                className="h-full flex flex-col"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
