"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { HiOutlineRefresh } from "react-icons/hi";
import { IoBarChart, IoLayers } from "react-icons/io5";

export default function TransformationHero() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.15),transparent_70%)]" />

      {/* Decorative elements */}
      <motion.div
        className="absolute top-40 right-[15%] w-72 h-72 border border-orange-500/20 rounded-full"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
      />

      <motion.div
        className="absolute bottom-20 left-[10%] w-48 h-48 border border-orange-500/30"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="inline-block mb-4 px-4 py-1 border border-orange-500/30 text-orange-500"
              style={{ clipPath: "polygon(0 0, 100% 0%, 95% 100%, 0% 100%)" }}
            >
              DIGITAL TRANSFORMATION
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black dark:text-white">
              Reimagine Your{" "}
              <span className="text-orange-500">Business</span> for the Digital Age
            </h1>

            <p className="text-xl text-gray-800 dark:text-gray-300 mb-8 max-w-2xl">
              We help organizations evolve their business models, operations,
              and customer experiences through strategic digital transformation
              initiatives.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact" className="flex items-center justify-center">
                  <button className="bg-green-500 hover:bg-green-600 text-white text-lg px-6 md:px-8 py-3 md:py-4 rounded-xl shadow-md flex items-center">
                    Start Your Transformation
                    <FaArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/portfolio" className="flex items-center justify-center">
                  <button className="bg-transparent border border-green-600 text-green-600 hover:bg-green-600 hover:text-white text-lg px-6 md:px-8 py-3 md:py-4 rounded-xl shadow-md transition-all">
                    Our Approach
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Professional Cards */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-pink-500 rounded-2xl blur-2xl opacity-20 pointer-events-none" />
              <div className="relative bg-white dark:bg-[#0f1115] backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 md:p-10 shadow-xl space-y-6">
                {[
                  {
                    icon: <IoBarChart className="h-6 w-6" />,
                    title: "Data-Driven Decision Making",
                    desc: "Turn your raw data into business intelligence that supports strategic decisions.",
                    color: "bg-gradient-to-br from-orange-500 to-pink-500",
                  },
                  {
                    icon: <HiOutlineRefresh className="h-6 w-6" />,
                    title: "Process Automation",
                    desc: "Eliminate bottlenecks and reduce manual tasks through smart automation.",
                    color: "bg-gradient-to-br from-cyan-500 to-blue-500",
                  },
                  {
                    icon: <IoLayers className="h-6 w-6" />,
                    title: "Digital-First Culture",
                    desc: "Create a culture of innovation and tech-first thinking across your teams.",
                    color: "bg-gradient-to-br from-purple-500 to-indigo-500",
                  },
                ].map((card, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start gap-5 p-5 bg-zinc-50 dark:bg-zinc-900 border border-transparent hover:border-orange-400/50 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
                    whileHover={{ y: -4 }}
                  >
                    <div
                      className={`w-14 h-14 rounded-full ${card.color} text-white flex items-center justify-center shadow-md`}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1 group-hover:text-orange-500 transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
