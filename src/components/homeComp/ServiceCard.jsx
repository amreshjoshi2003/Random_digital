"use client";
import { servicesData } from "@/data/home";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ServiceCard = ({ title, icon, technologies, index, url }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: "30%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 80%",
          end: "top 60%",
          scrub: false,
        },
        delay: index * 0.01,
        clearProps: "all",
      }
    );
  }, [index]);

  return (
    <Link href={url} className="block">
      <div
        ref={cardRef}
        className="flex items-center justify-start flex-col cursor-pointer border border-white/10 rounded-2xl p-3 sm:p-6 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] backdrop-blur-lg shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-[0_12px_40px_rgba(255,255,255,0.15)] mt-3 sm:mt-8 text-white"
      >
        <div className="bg-green-500 text-white w-fit p-2.5 sm:p-4 rounded-full -mt-7 sm:-mt-12 shadow-lg">
          {icon}
        </div>
        <h2 className="text-center text-sm sm:text-xl md:text-2xl mt-2.5 sm:mt-4 font-semibold tracking-wide">
          {title}
        </h2>
        <p className="text-xs sm:text-sm mt-2.5 sm:mt-4 text-center text-white/80 leading-relaxed">
          {technologies.join(", ")}
        </p>
      </div>
    </Link>
  );
};

export { ServiceCard, servicesData };
