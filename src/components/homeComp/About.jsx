"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import aboutImg from "../../../public/about.JPEG";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      }
    );

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-4 px-3 sm:py-14 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-4 sm:mb-10">
          <h2 className="text-gray-900 font-extrabold text-xl sm:text-4xl md:text-5xl">
            About Us
          </h2>
        </div>

        {/* Content */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-4 sm:gap-10">
          {/* Text Section */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-gray-700 text-sm sm:text-lg leading-relaxed">
              At <span className="text-[#dd960c] font-semibold">Radoms </span>
              <span className="text-[#0b8494] font-semibold">Digital</span>, we’re the
              architects of digital innovation. Specializing in web and app development,
              artificial intelligence, and a spectrum of IT services, we’re dedicated to
              shaping the future of technology.
            </p>

            {(showMore || !isMobile) && (
              <div className="mt-4 transition-all duration-300 ease-in-out">
                <p className="text-gray-700 text-sm sm:text-lg leading-relaxed">
                  With a customer-centric approach, we craft tailored solutions that empower
                  businesses to thrive in the digital age. Our team of experts combines
                  creativity with technical prowess to deliver cutting-edge solutions that
                  exceed expectations.
                  <br /><br />
                  From conceptualization to execution, we’re committed to bringing your
                  vision to life and driving measurable results. Join us on the journey to
                  redefine possibilities and unlock the full potential of your digital
                  endeavors.
                </p>
              </div>
            )}

            {isMobile && (
              <div className="mt-1">
                <button
                  onClick={() => setShowMore(!showMore)}
                  className="text-indigo-600 hover:underline font-semibold text-sm"
                >
                  {showMore ? "Read Less" : "Read More"}
                </button>
              </div>
            )}
          </div>

          {/* Image Section */}
          <div className="flex-1 flex justify-center">
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 w-full max-w-[260px] sm:max-w-[360px] md:max-w-[420px] lg:max-w-[480px] xl:max-w-[520px]">
              <Image
                src={aboutImg}
                alt="About Radoms Digital"
                width={700}
                height={500}
                loading="lazy"
                className="rounded-xl object-cover w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
