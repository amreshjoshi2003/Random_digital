"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { FaArrowRight, FaCode } from "react-icons/fa";
import { IoLayers } from "react-icons/io5";
import { MdOutlineSmartphone } from "react-icons/md";

export default function MobileHero() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      {/* Animated Background Blurs */}
      <motion.div
        className="absolute top-32 left-16 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/20 rounded-full filter blur-2xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto px-6 z-10 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left: Text Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-4 px-4 py-1 border border-orange-500 text-orange-400 font-semibold uppercase text-sm tracking-wider rounded-md bg-white/5 backdrop-blur"
              initial={{ scale: 0.9 }}
              whileHover={{ scale: 1 }}
            >
              Mobile App Development
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Transforming Ideas Into{" "}
              <span className="text-orange-400">Powerful Mobile Apps</span>
            </h1>

            <p className="text-lg text-white/80 mb-8 max-w-xl leading-relaxed">
              We craft feature-rich mobile applications with seamless UI, blazing-fast
              performance, and delightful user experiences for Android and iOS platforms.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Primary Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link href="/contact">
                  <button className="bg-gradient-to-r from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-semibold px-6 py-4 md:px-8 md:py-5 rounded-xl shadow-lg shadow-green-500/30 transition-all duration-300 flex items-center gap-2">
                    Start Your Mobile Project
                    <FaArrowRight className="h-5 w-5" />
                  </button>
                </Link>
              </motion.div>

              {/* ✨ Enhanced "View Our App Portfolio" Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Link href="/portfolio">
                  <button className="relative overflow-hidden px-6 py-4 md:px-8 md:py-5 rounded-xl font-semibold text-white shadow-md border border-cyan-400 bg-gradient-to-br from-cyan-600/30 to-teal-500/20 backdrop-blur-md hover:shadow-cyan-500/40 transition-all duration-300 flex items-center gap-2 group">
                    <span className="z-10">View Our App Portfolio</span>
                    <span className="absolute inset-0 bg-cyan-400/10 blur-md opacity-0 group-hover:opacity-40 transition duration-300" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: 3D Phone */}
          <motion.div
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="w-[280px] h-[560px] bg-gradient-to-b from-[#0F172A] to-[#1E293B] border-[6px] border-[#0F172A] rounded-[36px] shadow-2xl relative overflow-hidden mx-auto"
              initial={{ rotateY: -30 }}
              whileInView={{ rotateY: 0 }}
              transition={{ duration: 1 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-10"></div>

              {/* Screen */}
              <div className="h-full bg-gradient-to-b from-orange-500/10 to-zinc-900 p-4 pt-8">
                {/* Status bar */}
                <div className="flex justify-between text-xs text-white/70 mb-4">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <span>5G</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* App UI */}
                <div className="space-y-4">
                  <div className="h-40 bg-zinc-800/80 rounded-xl flex items-center justify-center">
                    <MdOutlineSmartphone className="text-orange-500 h-12 w-12" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-24 bg-zinc-800/80 rounded-lg flex items-center justify-center">
                      <FaCode className="h-8 w-8 text-orange-400" />
                    </div>
                    <div className="h-24 bg-zinc-800/80 rounded-lg flex items-center justify-center">
                      <IoLayers className="h-8 w-8 text-orange-400" />
                    </div>
                  </div>
                  <div className="h-12 bg-zinc-800/80 rounded-lg"></div>
                  <div className="h-12 bg-zinc-800/80 rounded-lg"></div>
                  <div className="h-12 bg-zinc-800/80 rounded-lg"></div>

                  <div className="absolute bottom-6 left-0 right-0 flex justify-around">
                    <div className="w-12 h-1 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating decor */}
            <motion.div
              className="absolute -bottom-6 -right-6 w-20 h-20 bg-orange-500/10 rounded-full border border-orange-500/30"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -top-6 -left-6 w-16 h-16 bg-purple-500/20"
              style={{
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
