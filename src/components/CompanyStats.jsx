"use client";

import { useEffect, useRef, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { FaProjectDiagram, FaSmile, FaBusinessTime } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const CompanyStats = () => {
  const stats = useMemo(
    () => [
      {
        number: 150,
        title: "Projects Completed",
        icon: <FaProjectDiagram className="text-[#0b8494] text-3xl mb-2" />,
      },
      {
        number: 140,
        title: "Happy Clients",
        icon: <FaSmile className="text-[#0b8494] text-3xl mb-2" />,
      },
      {
        number: 2,
        title: "Years in Business",
        icon: <FaBusinessTime className="text-[#0b8494] text-3xl mb-2" />,
      },
    ],
    []
  );

  const statRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, index) => {
        const obj = { val: 0 };
        gsap.to(obj, {
          scrollTrigger: {
            trigger: statRefs.current[index],
            start: "top 90%",
            toggleActions: "play none none none",
            once: true,
          },
          val: stat.number,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            if (statRefs.current[index]) {
              statRefs.current[index].innerHTML = `${Math.ceil(obj.val)}+`;
            }
          },
        });
      });
    });

    return () => ctx.revert();
  }, [stats]);

  return (
    <section
      id="company-stats"
      aria-label="Company Achievements and Digital Growth"
      className="relative w-full bg-gradient-to-br from-white to-[#f1f9f9] py-10 sm:py-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* SEO-Friendly Heading & Description */}
        <div className="text-center mb-8 sm:mb-14">
          <h2 className="text-xl sm:text-4xl font-extrabold text-[#0b8494] leading-tight">
            Our Proven Results in Web & App Development
          </h2>
          <p className="mt-3 sm:mt-5 text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto">
            With 2+ years of excellence, 150+ completed projects, and 140+ happy
            clients worldwide, we deliver innovative web and app development
            solutions that drive measurable business growth and lasting success.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/90 backdrop-blur-md px-6 py-8 rounded-2xl shadow-md text-center border border-gray-200 hover:shadow-[0_0_20px_rgba(11,132,148,0.3)] hover:scale-105 transition-transform duration-300"
            >
              <div className="flex flex-col items-center justify-center">
                {stat.icon}
                <h3
                  ref={(el) => (statRefs.current[index] = el)}
                  className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-[#0b8494] to-[#32b0b8] bg-clip-text text-transparent transition-all duration-500"
                >
                  0
                </h3>
                <p className="mt-2 text-sm sm:text-lg font-medium text-gray-700">
                  {stat.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Soft Background Orbs */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#0b8494]/10 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-[#0b8494]/10 rounded-full blur-3xl opacity-30"></div>
    </section>
  );
};

export default CompanyStats;
