"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function DesignHero() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden bg-[#f9f6f3] dark:bg-[#0f0f0f]">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,132,0,0.1),transparent_70%)] pointer-events-none" />

      {/* Animated Shapes */}
      <motion.div
        className="absolute top-40 right-[15%] w-72 h-72 border border-orange-500/20 rounded-full"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
      />
      <motion.div
        className="absolute bottom-20 left-[10%] w-48 h-48 border border-orange-500/30"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT: Text Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="inline-block mb-4 px-4 py-1 border border-orange-500/30 text-orange-500 font-semibold tracking-widest uppercase text-sm"
              style={{ clipPath: "polygon(0 0, 100% 0%, 95% 100%, 0% 100%)" }}
            >
              PRODUCT DESIGN & IDEATION
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black dark:text-white">
              Transform Ideas Into <span className="text-orange-500">Exceptional Products</span>
            </h1>

            <p className="text-lg text-gray-800 dark:text-gray-300 mb-8 max-w-2xl">
              We combine strategic thinking, user-centered design, and creative innovation to create products that delight users and drive business growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact" className="flex items-center justify-center">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-6 py-3 md:px-8 md:py-4 rounded-lg flex items-center">
                    Start Your Design Journey <FaArrowRight className="ml-2 h-5 w-5" />
                  </button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/portfolio" className="flex items-center justify-center">
                  <button className="border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white text-lg px-6 py-3 md:px-8 md:py-4 rounded-lg">
                    View Our Portfolio
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Cards Grid */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg blur-3xl opacity-20" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  {/* Card 1 */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 h-44 shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-orange-500/20 rounded flex items-center justify-center mb-3">
                      <div className="w-4 h-4 bg-orange-500 rounded-sm" />
                    </div>
                    <h3 className="text-sm font-semibold mb-1 text-black dark:text-white">User Research</h3>
                    <p className="text-xs text-gray-700 dark:text-white/60">
                      Understanding user needs and behaviors
                    </p>
                  </motion.div>

                  {/* Card 2 */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 h-52 shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-orange-500/20 rounded flex items-center justify-center mb-3">
                      <div className="w-4 h-4 bg-orange-500 rounded-full" />
                    </div>
                    <h3 className="text-sm font-semibold mb-1 text-black dark:text-white">UI/UX Design</h3>
                    <p className="text-xs text-gray-700 dark:text-white/60">
                      Creating intuitive and engaging user experiences
                    </p>
                  </motion.div>
                </div>

                <div className="space-y-4 mt-8">
                  {/* Card 3 */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 h-52 shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-orange-500/20 rounded flex items-center justify-center mb-3">
                      <div
                        className="w-4 h-4 bg-orange-500"
                        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
                      />
                    </div>
                    <h3 className="text-sm font-semibold mb-1 text-black dark:text-white">Product Strategy</h3>
                    <p className="text-xs text-gray-700 dark:text-white/60">
                      Aligning design with business objectives
                    </p>
                  </motion.div>

                  {/* Card 4 */}
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="bg-white dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 h-44 shadow-md transition-all"
                  >
                    <div className="w-10 h-10 bg-orange-500/20 rounded flex items-center justify-center mb-3">
                      <div
                        className="w-4 h-4 bg-orange-500"
                        style={{ clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)" }}
                      />
                    </div>
                    <h3 className="text-sm font-semibold mb-1 text-black dark:text-white">Prototyping</h3>
                    <p className="text-xs text-gray-700 dark:text-white/60">
                      Bringing ideas to life through interactive prototypes
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}