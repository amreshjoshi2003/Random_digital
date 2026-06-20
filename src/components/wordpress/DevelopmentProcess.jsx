"use client";
import React from "react";
import { motion } from "framer-motion";
import { Code, Monitor, Database, Rocket } from "lucide-react";

export default function DevelopmentProcess() {
  const steps = [
    {
      icon: <Code />,
      title: "Planning & Strategy",
      desc: "We analyze your requirements, set clear objectives, and create a roadmap for a successful project.",
    },
    {
      icon: <Monitor />,
      title: "Design & Prototyping",
      desc: "Our designers craft visually stunning, responsive, and user-friendly mockups for your approval.",
    },
    {
      icon: <Database />,
      title: "Development & Integration",
      desc: "Our expert developers bring the design to life, integrating all functionalities seamlessly.",
    },
    {
      icon: <Rocket />,
      title: "Testing & Launch",
      desc: "We rigorously test every feature for quality, security, and performance before the official launch.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Our Development Process
        </motion.h2>
        <motion.p
          className="text-gray-700 dark:text-gray-400 mb-16 text-lg sm:text-xl max-w-3xl mx-auto"
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          From concept to launch, we follow a structured development process to ensure every project is delivered with excellence and precision.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {/* Number badge */}
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-[#F4A300] to-[#FF4E50] text-white flex items-center justify-center font-bold text-lg shadow-lg">
                {idx + 1}
              </div>

              {/* Icon circle */}
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-[#F4A300]">
                {React.cloneElement(step.icon, { className: "w-8 h-8" })}
              </div>

              <h4 className="text-xl font-semibold mb-2">{step.title}</h4>
              <p className="text-gray-700 dark:text-gray-300 text-sm">{step.desc}</p>
            </motion.div>
          ))}

    
        </div>
      </div>
    </section>
  );
}
