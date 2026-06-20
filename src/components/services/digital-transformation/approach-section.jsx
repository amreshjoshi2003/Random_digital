"use client";

import { approachSteps } from "@/data/service/digital-transformation";
import { motion } from "framer-motion";

export default function TransformationApproach() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#fdfdfd] to-[#f5f5f5] dark:from-[#0f0f11] dark:to-[#1a1a1e] relative">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.08),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-5">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-1 bg-orange-500 rounded-full" />
                <h3 className="text-orange-500 font-medium uppercase tracking-wider">
                  Our Approach
                </h3>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Transformation <span className="text-orange-500">Methodology</span>
            </h2>

            <p className="text-gray-700 dark:text-gray-300 mb-10">
              Our proven approach to digital transformation ensures measurable
              outcomes and sustainable change. We focus on aligning technology
              initiatives with business goals while managing the human aspects
              of change.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {approachSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flex items-start"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <motion.div
                    className="mt-1 mr-4 p-3 rounded-xl bg-white dark:bg-zinc-800 text-orange-500 shadow-md"
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 8px 24px rgba(249, 115, 22, 0.4)",
                    }}
                  >
                    {step.icon}
                  </motion.div>
                  <div>
                    <h4 className="text-lg font-semibold text-[#0b8494] dark:text-cyan-400 mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-700 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 🌟 Advanced Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="mt-10 px-6 py-3 rounded-full font-semibold shadow-xl 
                         bg-gradient-to-r from-orange-500 to-pink-500 text-white 
                         dark:from-orange-600 dark:to-pink-600
                         hover:shadow-[0_0_15px_rgba(249,115,22,0.4)]
                         transition-all duration-300 focus:outline-none focus:ring-2 
                         focus:ring-offset-2 focus:ring-orange-400 dark:focus:ring-orange-600"
            >
              Explore Our Process
            </motion.button>
          </motion.div>

          {/* Right Side Impact Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl blur-2xl opacity-20 pointer-events-none" />
              <div className="relative bg-white/80 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                  Transformation Impact
                </h3>

                <div className="space-y-6">
                  {[
                    { label: "Operational Efficiency", value: 85 },
                    { label: "Customer Experience", value: 92 },
                    { label: "Revenue Growth", value: 78 },
                    { label: "Time-to-Market", value: 65 },
                  ].map((item, i) => (
                    <div className="space-y-2" key={i}>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-800 dark:text-gray-300">
                          {item.label}
                        </span>
                        <span className="text-sm font-semibold text-orange-500">
                          {item.value}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full"
                          initial={{ width: "0%" }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.2 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-zinc-300 dark:border-zinc-700">
                  <h4 className="font-semibold mb-4 text-gray-800 dark:text-gray-200">
                    Client Success:
                  </h4>
                 <blockquote className="italic text-gray-700 dark:text-gray-300 border-l-4 border-orange-500 pl-4">
                     &ldquo;The digital transformation initiative led by this team has
                        revolutionized our business operations and significantly
                               improved our customer engagement metrics.&rdquo;
                 </blockquote>

                  <div className="mt-3 text-sm text-orange-500 font-medium">
                    — Michael Chen, CTO at Enterprise Solutions
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
