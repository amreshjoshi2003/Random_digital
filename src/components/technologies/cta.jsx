"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function CTA({
  caption,
  titleFirst,
  titleSecond,
  description,
  btnUrl,
  btn,
}) {
  return (
    <section className="pt-6 pb-10 md:py-20 bg-gradient-to-b from-red-100 via-red-200 to-red-100 relative">
      {/* Decorative radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(220,38,38,0.1),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <Link href={btnUrl} className="block cursor-pointer">
          <motion.div
            className="max-w-5xl mx-auto bg-white/90 backdrop-blur-md rounded-2xl border border-red-200 p-5 sm:p-8 md:p-14 shadow-2xl text-center transition-transform duration-300 hover:shadow-xl hover:-translate-y-1"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Icon */}
            <div className="inline-block mx-auto mb-4 md:mb-6">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-red-100 flex items-center justify-center text-red-500 shadow-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
            </div>

            {/* Title & Description */}
            <motion.div
              className="text-center mb-8 md:mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 md:mb-4">
                <div className="flex items-center justify-center space-x-3">
                  <span className="w-8 h-[2px] md:w-10 bg-red-400 rounded-full"></span>
                  <h3 className="text-red-500 font-semibold uppercase tracking-wider text-sm">
                    {caption}
                  </h3>
                  <span className="w-8 h-[2px] md:w-10 bg-red-400 rounded-full"></span>
                </div>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-snug md:leading-tight mb-3 md:mb-4">
                {titleFirst}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500">
                  {titleSecond}
                </span>
              </h2>
              <p className="text-gray-700 text-base md:text-lg max-w-2xl mx-auto">
                {description}
              </p>
            </motion.div>

            {/* Buttons */}
            <div
              className="flex flex-col sm:flex-row justify-center items-center gap-3 md:gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact">
                  <button className="bg-red-500 hover:bg-red-600 text-white text-base md:text-lg px-5 md:px-8 py-3 md:py-4 rounded-xl shadow-md flex items-center transition-all">
                    Contact With Us
                    <FaArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                  </button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href={btnUrl}>
                  <button className="bg-white text-red-600 border border-red-400 hover:bg-red-100 text-base md:text-lg px-5 md:px-8 py-3 md:py-4 rounded-xl shadow-md transition-all">
                    {btn}
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </Link>
      </div>
    </section>
  );
}
