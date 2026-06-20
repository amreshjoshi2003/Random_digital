"use client";

import { motion } from "motion/react";

export default function UseCases({
  titleFirst,
  titleSecond,
  description,
  data,
}) {
  return (
    <section className="py-16 bg-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(124,58,237,0.1),transparent_60%)]" />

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
              <div className="w-12 h-1 bg-indigo-400 rounded-full" />
              <h3 className="text-indigo-400 font-medium uppercase tracking-wider">
                use cases
              </h3>
              <div className="w-12 h-1 bg-indigo-400 rounded-full" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-black">
            {titleFirst} <span className="text-indigo-400">{titleSecond}</span>
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto">{description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {data.map((useCase, index) => (
            <motion.div
              key={index}
              className="bg-[#0b8494]  backdrop-blur-sm rounded-lg p-6 border border-zinc-800"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 30px -15px rgba(124, 58, 237, 0.2)",
                borderColor: "rgba(124, 58, 237, 0.3)",
              }}
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-orange-500 mb-4">
                {useCase.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
              <p className="text-white/70">{useCase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
