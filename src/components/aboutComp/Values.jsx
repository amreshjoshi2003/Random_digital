"use client";

import React from "react";
import { values } from "@/data/aboutUs";
import { motion } from "framer-motion";

// Single Value Card
const Values = ({ icon, title, description }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="flex items-center text-center flex-col px-6 py-8 md:px-8 md:py-10 rounded-2xl shadow-md bg-[#f6fafd] border border-gray-200 hover:shadow-lg transition-all duration-300"
    >
      <div className="text-4xl mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-full shadow-md">
        {icon}
      </div>
      <h3 className="text-lg sm:text-xl font-bold mb-2 text-[#1a1a1a]">
        {title}
      </h3>
      <p className="text-sm sm:text-base text-[#444444]">
        {description}
      </p>
    </motion.div>
  );
};

// Value List Section
const ValuesList = () => {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-8 py-12 bg-[#eef3f8] rounded-3xl">
      <div className="max-w-7xl mx-auto">
        

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Values
              key={index}
              icon={value.icon}
              title={value.title}
              description={value.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesList;
