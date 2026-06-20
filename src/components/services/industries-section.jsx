"use client";

import { motion } from "motion/react";

export const IndustriesSection = ({
  titleFirst,
  titleSecond,
  description,
  data,
}) => {
  return (
    <section
      id="industries"
      className="py-20 bg-gradient-to-b from-white to-[#f5f5f5] relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            {titleFirst} <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto">{description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((industry, index) => (
            <motion.div
              key={index}
              className="bg-[#0b8494] backdrop-blur-sm rounded-xl p-6 border  hover:border-green-700 transition-all"
              // initial={{ opacity: 0, y: 30 }}
              // whileInView={{ opacity: 1, y: 0 }}
              // viewport={{ once: true, margin: "-100px" }}
              // transition={{ duration: 0.5, delay: index * 0.1 }}
              // whileHover={{
              //   y: -5,
              //   boxShadow: "0 10px 30px -15px rgba(249, 115, 22, 0.2)",
              //   backgroundColor: "rgba(255, 255, 255, 0.07)",
              // }}
            >
              <motion.div
                className="w-16 h-16 rounded-lg bg-gradient-to-br from-white to-white flex items-center justify-center mb-4 text-orange-500"
                whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ duration: 0.5 }}
              >
                {industry.icon}
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">{industry.name}</h3>
              <p className="text-white/70 ml-1">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};