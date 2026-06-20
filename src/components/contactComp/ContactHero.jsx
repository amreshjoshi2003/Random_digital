"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ContactHero = () => {
  return (
    <section className="relative w-full min-h-[60vh] pt-[80px] pb-16 overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/contact/contact-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Text Content */}
      <div className="relative z-10 px-4 text-center max-w-3xl">
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-3xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg"
        >
          Let’s Build Something <br /> Great Together
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sm sm:text-base md:text-lg text-white/90 mt-4"
        >
          We&apos;re here to discuss your ideas and turn them into powerful digital products.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8"
        >
          <Link
            href="#contact"
            className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-xl transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              Let’s Build <span className="text-xl"></span>
            </span>
            <span className="absolute inset-0 rounded-full opacity-20 group-hover:opacity-30 bg-white blur-sm transition-opacity duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHero;
