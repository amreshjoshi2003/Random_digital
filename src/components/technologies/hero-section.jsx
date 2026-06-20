"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlockchainHero({
  caption,
  titleFirst,
  titleSecond,
  description,
  imageSrc,
  imageAlt,
}) {
  return (
    <section className="pt-6 md:pt-20 lg:pt-16 pb-16 md:pb-20 lg:pb-16 relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white text-gray-900">
      {/* Decorative radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.15),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-12">
          {/* Left Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Caption */}
            <motion.div
              className="inline-block mb-3 md:mb-4 px-4 py-1 text-sm font-semibold border border-indigo-500/30 text-indigo-500 bg-white shadow-sm rounded-tr-lg rounded-bl-lg"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {caption}
            </motion.div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 md:mb-6 leading-snug md:leading-tight tracking-tight">
              {titleFirst}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
                {titleSecond}
              </span>
            </h1>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-700 mb-8 md:mb-10 max-w-xl leading-relaxed">
              {description}
            </p>

            {/* Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link href="/contact">
                <button className="relative inline-flex items-center gap-2 px-6 py-3 text-base md:text-lg font-semibold text-white rounded-xl shadow-lg bg-gradient-to-br from-emerald-500 via-lime-500 to-green-600 transition-all duration-500 hover:from-green-600 hover:via-emerald-500 hover:to-lime-600 hover:shadow-xl">
                  <span className="relative z-10">Let&rsquo;s Build</span>
                  <FaArrowRight className="h-5 w-5 relative z-10" />
                  <span className="absolute inset-0 bg-gradient-to-br from-green-400 via-emerald-500 to-lime-500 opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-xl blur-sm" />
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Image - Hidden on Mobile */}
          <motion.div
            className="hidden lg:block lg:w-1/2 relative"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
          >
            <div className="relative p-4 rounded-2xl border border-gray-200 bg-white shadow-2xl hover:shadow-indigo-100 transition-shadow duration-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-2xl opacity-25"></div>
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={600}
                height={600}
                className="relative z-10 rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
