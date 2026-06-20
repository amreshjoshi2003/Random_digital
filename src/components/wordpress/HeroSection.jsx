"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Link from "next/link"; // remove if not Next.js

export default function Hero() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const stats = [
    {
      title: "500+",
      text: "High-Impact Projects Delivered Worldwide",
    },
    {
      title: "98%",
      text: "Consistent Client Satisfaction Rate",
    },
    {
      title: "24/7",
      text: "Dedicated Support & Maintenance Services",
    },
    {
      title: (
        <span className="flex items-center gap-1">
          4.9
          <Star className="text-yellow-400 fill-yellow-400 w-5 h-5" />
        </span>
      ),
      text: "Top-Rated WordPress Partner",
    },
  ];

  return (
    <section className="bg-gray-950 pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 grid lg:grid-cols-2 gap-10 items-center">
        {/* Left content */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Premium WordPress Development Services
          </h1>
          <p className="text-gray-300 mt-4 text-base md:text-lg">
            Transform your business with custom WordPress solutions. From
            stunning themes to powerful plugins, we deliver exceptional web
            experiences that drive results.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/contact">
              <button className="w-full sm:w-auto bg-gradient-to-r from-yellow-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-pink-500 hover:to-yellow-500 transition-colors">
                Get Started Today
              </button>
            </Link>
            <Link href="/contact">
              <button className="w-full sm:w-auto border border-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 hover:border-yellow-500 transition-colors">
                Watch Demo
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Right content - stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full"
        >
          {stats.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-gray-900 p-6 rounded-2xl shadow-md hover:shadow-xl hover:bg-gray-800 transition-colors text-center sm:text-left"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm md:text-base mt-1">
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
