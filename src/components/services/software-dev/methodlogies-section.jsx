"use client";

import { methodologySteps } from "@/data/service/software-dev";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaChevronRight } from "react-icons/fa";

export default function MethodologySection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process"
      className="py-20 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(128,77,238,0.15),transparent_60%)] pointer-events-none z-0" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
              <h3 className="text-purple-400 font-medium uppercase tracking-wider">
                Our Process
              </h3>
              <div className="w-12 h-1 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Development{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Methodology
            </span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            We follow a structured yet flexible approach to software development that ensures quality, efficiency, and alignment with your business goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Step List */}
          <div className="lg:col-span-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-xl">
              {methodologySteps.map((step, index) => (
                <motion.div
                  key={index}
                  onClick={() => setActiveStep(index)}
                  whileHover={{ scale: activeStep === index ? 1 : 1.02 }}
                  className={`flex items-center p-4 cursor-pointer transition-all duration-300 border-l-4 ${
                    activeStep === index
                      ? "bg-white/5 border-purple-500"
                      : "hover:bg-white/5 border-transparent"
                  }`}
                >
                  <div
                    className={`p-2 rounded-full mr-3 transition-colors duration-300 ${
                      activeStep === index
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : "bg-white/10 text-purple-200"
                    }`}
                  >
                    {step.icon}
                  </div>
                  <div className="flex-grow">
                    <h3
                      className={`font-semibold text-md ${
                        activeStep === index ? "text-purple-400" : "text-gray-300"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <FaChevronRight
                    className={`transition-transform ${
                      activeStep === index ? "text-purple-400 rotate-90" : "text-gray-400"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeStep}
              className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-2xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white mr-4">
                  {methodologySteps[activeStep].icon}
                </div>
                <h3 className="text-2xl font-bold text-purple-300">
                  {methodologySteps[activeStep].title}
                </h3>
              </div>

              <p className="text-gray-300 mb-6">
                {methodologySteps[activeStep].description}
              </p>

              <div className="space-y-3">
                <h4 className="font-semibold text-purple-400 mb-2">
                  Key Activities:
                </h4>
                {methodologySteps[activeStep].details.map((detail, idx) => (
                  <motion.div
                    key={idx}
                    className="flex items-start text-gray-300"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                  >
                    <div className="w-2 h-2 mt-2 mr-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                    <span>{detail}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
