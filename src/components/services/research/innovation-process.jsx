"use client";

import { processSteps } from "@/data/service/research";
import { motion } from "framer-motion";

export default function InnovationProcess() {
  return (
    <section className="py-24 relative bg-gradient-to-br from-[#fff] via-[#f8f9fb] to-[#f5f5f5] dark:from-[#0b0c0f] dark:via-[#121317] dark:to-[#0f1012] transition-colors">
      {/* Radial Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,171,0,0.08),transparent_60%)] pointer-events-none z-0" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-[2px] bg-orange-500 rounded-full" />
            <h3 className="text-orange-500 font-semibold uppercase tracking-wider">
              Our Process
            </h3>
            <div className="w-12 h-[2px] bg-orange-500 rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-800 dark:text-white leading-tight">
            Innovation <span className="text-orange-500">Methodology</span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto mt-4 text-lg">
            Our structured approach to innovation ensures breakthrough results and value-driven outcomes.
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              className="relative bg-white dark:bg-zinc-900/80 border border-zinc-100 dark:border-zinc-700 rounded-2xl p-6 shadow-xl transition-all overflow-hidden group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -6,
                transition: { type: "spring", stiffness: 200 },
              }}
            >
              {/* Glowing gradient background layer on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-orange-100 via-yellow-100 to-transparent dark:from-orange-900/10 dark:via-yellow-900/10 blur-2xl z-0" />

              <div className="relative z-10">
                {/* Icon and Step Number */}
                <div className="flex items-center mb-5">
                  <motion.div
                    className="w-14 h-14 bg-white text-orange-500 dark:bg-zinc-800 rounded-full flex items-center justify-center text-xl shadow-md mr-4"
                    whileHover={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {step.icon}
                  </motion.div>
                  <div className="w-9 h-9 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center shadow">
                    {index + 1}
                  </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
