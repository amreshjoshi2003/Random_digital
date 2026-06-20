"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const textVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 10) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white">
      {/* Animated Blobs */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-orange-500 opacity-20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-pink-600 opacity-20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT SIDE */}
          <div className="lg:w-1/2">
            <motion.div
              className="inline-block mb-4 px-4 py-1 border border-orange-400/30 text-orange-400 text-sm tracking-widest"
              style={{ clipPath: "polygon(0 0, 100% 0%, 95% 100%, 0% 100%)" }}
              initial="hidden"
              animate="visible"
              custom={0}
              variants={textVariant}
            >
              INNOVATIVE SOFTWARE SOLUTIONS
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial="hidden"
              animate="visible"
              custom={1}
              variants={textVariant}
            >
              We Build{" "}
              <span className="bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
                Powerful Software
              </span>{" "}
              That Solves Real Problems
            </motion.h1>

            <motion.p
              className="text-lg text-gray-300 mb-8 max-w-2xl"
              initial="hidden"
              animate="visible"
              custom={2}
              variants={textVariant}
            >
              Custom software development that transforms your ideas into
              scalable, efficient, and future-proof solutions.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial="hidden"
              animate="visible"
              custom={3}
              variants={textVariant}
            >
              <Link href="/contact">
                <button className="bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 transition-all text-white text-lg px-6 py-3 rounded-lg flex items-center shadow-md">
                  Let&apos;s build your app <FaArrowRight className="ml-2" />
                </button>
              </Link>

              <Link href="/portfolio">
                <button className="border border-orange-400 text-orange-400 hover:bg-orange-500 hover:text-white transition-all text-lg px-6 py-3 rounded-lg">
                  View Our Work
                </button>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="relative p-1 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 blur-[2px] absolute inset-0 z-0" />
            <div className="relative bg-black/80 backdrop-blur-lg rounded-xl border border-white/10 p-5 z-10">
              <div className="flex gap-2 px-3 py-2 bg-black/60 rounded-t-lg">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="p-4">
                <pre className="text-sm text-white/90 font-mono leading-relaxed">
                  <code>
                    <span className="text-green-400">{`// Modern Development`}</span>
                    {"\n"}
                    <span className="text-blue-400">function </span>
                    <span className="text-yellow-300">createSolution</span>
                    (problem) {"{\n"}
                    {"  "}
                    <span className="text-purple-400">
                      const analysis = analyzeRequirements(problem);
                    </span>
                    {"\n  "}
                    <span className="text-purple-400">
                      const design = createArchitecture(analysis);
                    </span>
                    {"\n  "}
                    <span className="text-purple-400">
                      const solution = buildSoftware(design);
                    </span>
                    {"\n  "}
                    <span className="text-green-400">{`// Continuous Delivery`}</span>
                    {"\n  "}
                    return deployAndMaintain(solution);
                    {"\n"}
                    {"}"}
                    {"\n\n"}
                    <span className="text-orange-400">
                      createSolution(
                      <span className="text-green-400">
                        &ldquo;Your Business&rdquo;
                      </span>
                      );
                    </span>
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
