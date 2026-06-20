"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ProcessSection({
  titleFirst,
  titleSecond,
  description,
  data,
}) {
  const [showAllMobile, setShowAllMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="process"
      className="pt-8 sm:pt-24 pb-24 bg-gradient-to-br from-[#fcfeff] via-[#f7f7f7] to-[#f0f0f0] text-black relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,rgba(249,115,22,0.08),transparent_50%)]" />
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 sm:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold mb-2 sm:mb-4 text-gray-900">
            {titleFirst}{" "}
            <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 max-w-2xl mx-auto">
            {description}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400/70 via-orange-300/40 to-transparent transform -translate-x-1/2" />

          <div className="space-y-8 sm:space-y-16 lg:space-y-0">
            {data.map((step, index) => {
              const shouldShow =
                !isMobile || showAllMobile || index === 0;

              if (!shouldShow) return null;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div
                    className={`lg:flex items-start ${
                      index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    {/* Timeline Dot for Desktop */}
                    <motion.div
                      className="hidden lg:flex absolute left-1/2 w-10 h-10 rounded-full bg-orange-500 items-center justify-center text-white font-bold z-10 transform -translate-x-1/2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                        delay: index * 0.15 + 0.2,
                      }}
                    >
                      {index + 1}
                    </motion.div>

                    {/* Step Card */}
                    <div
                      className={`lg:w-1/2 ${
                        index % 2 === 0 ? "lg:pr-16" : "lg:pl-16"
                      }`}
                    >
                      <motion.div
                        className="bg-white/70 backdrop-blur-md rounded-xl border border-white/20 p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all"
                        whileHover={{
                          y: -5,
                          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                          backgroundColor: "rgba(255,255,255,0.8)",
                        }}
                      >
                        {/* Mobile View Heading */}
                        <div className="flex items-center mb-2 sm:mb-4 lg:hidden">
                          <div className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold mr-3 sm:mr-4">
                            {index + 1}
                          </div>
                          <h3 className="text-base sm:text-xl font-semibold">
                            {step.title}
                          </h3>
                        </div>

                        {/* Desktop View Heading */}
                        <div className="hidden lg:flex items-center mb-4">
                          <motion.div
                            className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 text-orange-600 flex items-center justify-center text-2xl mr-4"
                            whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                            transition={{ duration: 0.6 }}
                          >
                            {step.icon}
                          </motion.div>
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                        </div>

                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          {step.description}
                        </p>
                      </motion.div>
                    </div>

                    <div className="lg:w-1/2" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Show More / Hide Button - Mobile Only */}
          {isMobile && data.length > 1 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAllMobile((prev) => !prev)}
                className="text-orange-600 font-semibold hover:underline"
              >
                {showAllMobile ? "Hide" : "Show More"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
