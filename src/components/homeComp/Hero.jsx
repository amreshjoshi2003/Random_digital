"use client";
import { slides } from "@/data/home";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { RxDotFilled } from "react-icons/rx";
import Button from "../Button";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  useEffect(() => {
    const autoScroll = setInterval(nextSlide, 6000);
    return () => clearInterval(autoScroll);
  }, [currentIndex]);

  const { title, description, image, button } = slides[currentIndex];

  return (
    <section
      id="hero"
      className="relative w-full bg-gradient-to-br from-[#f8f9fa] via-[#eef1f4] to-[#e3e6e9] overflow-hidden group"
      aria-label="Hero Section"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="flex flex-col md:flex-row items-center justify-between w-full px-6 sm:px-10 md:px-16 lg:px-24 py-14 md:py-20 max-w-[1500px] mx-auto"
        >
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left space-y-5">
            <h1 className="text-[#111] text-[26px] sm:text-[34px] md:text-[46px] lg:text-[52px] font-extrabold leading-snug tracking-tight drop-shadow-sm">
              {title}
            </h1>
            <p className="text-[15px] sm:text-[17px] md:text-[19px] text-[#444] max-w-2xl mx-auto md:mx-0 leading-relaxed">
              {description}
            </p>

            <div className="pt-4 flex justify-center md:justify-start">
              <Link href={button} aria-label="Explore Our Services">
                <Button title="Explore Our Services" />
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 mt-10 md:mt-0 flex justify-center items-center">
            <div className="relative w-full max-w-[500px] lg:max-w-[600px]">
              <Image
                src={image}
                alt={`${title} illustration`}
                width={600}
                height={600}
                priority
                className="object-contain w-full h-auto transition-transform duration-700 hover:scale-105 drop-shadow-2xl rounded-3xl"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <div className="hidden sm:group-hover:block absolute top-1/2 left-5 transform -translate-y-1/2 z-20">
        <BsChevronCompactLeft
          onClick={prevSlide}
          size={38}
          className="text-[#333] bg-white/80 rounded-full p-1.5 cursor-pointer hover:bg-[#ff7b00]/90 hover:text-white transition-all shadow-md"
        />
      </div>
      <div className="hidden sm:group-hover:block absolute top-1/2 right-5 transform -translate-y-1/2 z-20">
        <BsChevronCompactRight
          onClick={nextSlide}
          size={38}
          className="text-[#333] bg-white/80 rounded-full p-1.5 cursor-pointer hover:bg-[#ff7b00]/90 hover:text-white transition-all shadow-md"
        />
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`cursor-pointer text-2xl transition-transform ${
              currentIndex === index
                ? "text-[#ff7b00] scale-125"
                : "text-gray-400 hover:text-[#ff7b00]"
            }`}
          >
            <RxDotFilled />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
