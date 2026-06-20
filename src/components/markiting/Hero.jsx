"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const Hero = () => {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("/contact");
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  const buttonHover = {
    scale: 1.05,
    transition: { duration: 0.2, ease: "easeInOut" },
  };

  return (
    <section
      className="relative bg-gray-50 text-gray-900 py-12 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-32 overflow-hidden"
      id="digital-marketing-hero"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-start space-y-4">

        {/* ✅ SEO Heading */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-snug sm:leading-tight md:leading-tight lg:leading-tight"
        >
          Empower Your Brand with{" "}
          <span className="text-red-500">Data-Driven Digital Marketing</span>
        </motion.h1>

        {/* ✅ SEO Subheading */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
          className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl max-w-full sm:max-w-xl md:max-w-2xl leading-relaxed"
        >
          At <strong>Radoms Digital</strong>, we specialize in SEO, PPC, and
          Social Media Marketing that drive measurable growth. Our
          <strong> data-driven strategies</strong> increase website traffic,
          generate qualified leads, and maximize ROI for global businesses.
        </motion.p>

        {/* ✅ CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mt-4"
        >
          <motion.button
            whileHover={buttonHover}
            onClick={handleRedirect}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors duration-300 font-semibold text-sm sm:text-base"
          >
            Get Your Free Strategy Call
          </motion.button>

          <motion.button
            whileHover={buttonHover}
            onClick={() => router.push("/portfolio")}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg border border-gray-400 hover:bg-gray-200 transition-colors duration-300 font-semibold text-sm sm:text-base"
          >
            Explore Our Success Stories
          </motion.button>
        </motion.div>

        {/* ✅ Stats for Trust */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.45 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 w-full text-center sm:text-left"
        >
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">500+</h3>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base">
              SEO & Marketing Projects Delivered
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">98%</h3>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base">
              Client Retention Rate
            </p>
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold">2.5M+</h3>
            <p className="text-gray-600 text-xs sm:text-sm md:text-base">
              Qualified Leads Generated
            </p>
          </div>
        </motion.div>

        {/* ✅ Animated Decorative Circles */}
        <motion.div
          className="absolute top-0 left-0 w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 bg-red-500 rounded-full opacity-10 mix-blend-overlay"
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-28 sm:w-36 md:w-40 h-28 sm:h-36 md:h-40 bg-blue-500 rounded-full opacity-10 mix-blend-overlay"
          animate={{ y: [0, -15, 0], x: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
        />
      </div>
    </section>
  );
};

export default Hero;
