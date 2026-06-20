"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const cardColors = [
  "bg-gradient-to-br from-[#fef6e4] to-[#fdebd0]",
  "bg-gradient-to-br from-[#e0f7fa] to-[#f1f8ff]",
  "bg-gradient-to-br from-[#f3e5f5] to-[#e8eaf6]",
  "bg-gradient-to-br from-[#e8f5e9] to-[#f1f8e9]",
  "bg-gradient-to-br from-[#fff3e0] to-[#ffe0b2]",
];

export default function TechnologiesSection({
  caption,
  titleFirst,
  titleSecond,
  description,
  active,
  data,
}) {
  const [activeTab, setActiveTab] = useState(active);

  return (
    <section
      id="technologies"
      className="py-24 relative bg-gradient-to-br from-[#fefefe] to-[#f3f4f6]"
    >
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-12 h-1 bg-orange-500 rounded-full" />
            <h3 className="text-orange-500 font-semibold uppercase tracking-wider text-sm">
              {caption}
            </h3>
            <div className="w-12 h-1 bg-orange-500 rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1a1a1a]">
            {titleFirst} <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-[#444444] max-w-2xl mx-auto mt-4 text-lg">
            {description}
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="bg-white p-2 rounded-xl flex flex-wrap gap-3 shadow-md backdrop-blur-lg border border-gray-200">
            {Object.keys(data).map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2 text-sm md:text-base font-medium capitalize rounded-lg transition-all duration-300 ${
                  activeTab === category
                    ? "bg-orange-500 text-white shadow"
                    : "text-[#333333] hover:text-orange-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.07,
              },
            },
          }}
        >
          {data[activeTab]?.map((tech, index) => (
            <motion.div
              key={tech}
              className={`rounded-xl border shadow-md text-center h-24 flex items-center justify-center text-base font-semibold text-[#1a1a1a] transition-all duration-300 hover:scale-[1.03] hover:shadow-lg border-gray-200 ${
                cardColors[index % cardColors.length]
              }`}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
