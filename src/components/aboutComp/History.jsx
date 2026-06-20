"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const History = () => {
  return (
    <section
      id="company-history"
      aria-labelledby="company-history-heading"
      className="w-full flex justify-center bg-gradient-to-b from-white via-slate-50 to-white py-16 px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="max-w-5xl w-full"
      >
        <article
          className="bg-white rounded-3xl border border-gray-200 shadow-xl hover:shadow-2xl transform transition-all duration-500 hover:scale-[1.02]"
          itemScope
          itemType="https://schema.org/Organization"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6 p-6 sm:p-10">
            {/* Icon Circle */}
            <motion.div
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
              aria-hidden="true"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white via-blue-100 to-blue-200 shadow-inner flex items-center justify-center ring-2 ring-blue-400/30">
                <Image
                  src="/aboutimg/growth.png"
                  alt="Growth icon"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </div>
            </motion.div>

            {/* Content */}
            <div className="flex-grow">
              <motion.h2
                id="company-history-heading"
                itemProp="name"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2"
              >
                Our Journey: From Vision to Reality
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-blue-500 text-sm sm:text-base font-medium mb-3"
              >
                <span itemProp="slogan">Radoms Digital: Innovating Since 2022</span>
              </motion.p>

              <motion.p
                itemProp="description"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-gray-600 text-sm sm:text-base leading-relaxed"
              >
                Founded in 2022, Radoms Digital began with a simple vision: to bridge the gap between technology and business. Our founders brought together a team of highly skilled professionals with diverse backgrounds in software engineering, IT consulting, and project management. Over the years, we have grown into a trusted partner for businesses looking to leverage technology for a competitive edge.
              </motion.p>
            </div>
          </div>
        </article>
      </motion.div>
    </section>
  );
};

export default History;
