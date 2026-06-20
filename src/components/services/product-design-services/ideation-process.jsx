"use client";

import { processSteps } from "@/data/service/product-design-service";
import { motion } from "framer-motion";

export default function IdeationProcess() {
  return (
    <section
      id="process"
      className="py-24 relative bg-gradient-to-b from-[#fcfeff] via-[#f9f9f9] to-[#f5f5f5] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.08),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-1 bg-orange-500 rounded-full" />
            <h3 className="text-orange-500 font-semibold uppercase tracking-wider text-sm">
              Our Process
            </h3>
            <div className="w-12 h-1 bg-orange-500 rounded-full" />
          </div>
          <h2 className="text-4xl font-bold text-zinc-900 mb-4">
            Product <span className="text-orange-500">Ideation Process</span>
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto text-base">
            Our structured yet flexible approach to product ideation ensures we create innovative solutions that address real user needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="rounded-2xl p-5 bg-white border border-zinc-200 shadow-xl hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                >
                  <div className="flex items-center mb-3">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${step.color} text-white flex items-center justify-center font-bold mr-3 shadow-md`}
                    >
                      {index + 1}
                    </div>
                    <h3 className="font-semibold text-lg text-zinc-900">{step.title}</h3>
                  </div>
                  <p className="text-sm text-zinc-600">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-orange-400/20 to-orange-500/20 rounded-3xl blur-2xl opacity-40" />
              <div className="relative bg-white border border-zinc-200 rounded-3xl shadow-2xl p-8">
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">
                  Design Thinking Approach
                </h3>
                <p className="text-gray-700 mb-8">
                  We apply design thinking principles to solve complex problems and create innovative solutions that users love.
                </p>

                <div className="relative h-64 mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-center shadow-md">
                      Design Thinking
                    </div>
                  </div>
                  {["Empathize", "Define", "Ideate", "Prototype", "Test"].map(
                    (label, index) => {
                      const angle = (index * 72 * Math.PI) / 180;
                      const radius = 120;
                      const x = Math.cos(angle) * radius + 160;
                      const y = Math.sin(angle) * radius + 128;

                      return (
                        <motion.div
                          key={label}
                          className="absolute w-20 h-20 bg-orange-50 rounded-full border border-orange-200 text-center flex items-center justify-center text-[11px] font-medium text-orange-600 shadow-md"
                          style={{ left: x - 40, top: y - 40 }}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: 0.5 + index * 0.1,
                          }}
                        >
                          {label}
                        </motion.div>
                      );
                    }
                  )}
                </div>

                <div className="flex justify-between text-xs text-gray-600">
                  <span>User-Centered</span>
                  <span>Iterative</span>
                  <span>Collaborative</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
