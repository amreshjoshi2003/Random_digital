"use client";

import { motion } from "motion/react";

export default function TechnologyServices({
  caption,
  titleFirst,
  titleSecond,
  description,
  data,
}) {
  return (
    <section
      id="services"
      className="pt-4 md:pt-20 pb-20 bg-gradient-to-b from-[#FCFEFF] to-[#F5F5F5] dark:from-[#0f172a] dark:to-[#1e293b] relative transition-colors duration-500"
    >
      {/* Decorative radial light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(124,58,237,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_70%_50%,rgba(124,58,237,0.15),transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-1 bg-indigo-500 rounded-full" />
              <h3 className="text-indigo-500 dark:text-indigo-400 font-medium uppercase tracking-wider text-sm">
                {caption}
              </h3>
              <div className="w-12 h-1 bg-indigo-500 rounded-full" />
            </div>
          </div>
          <h2 className="text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
            {titleFirst}{" "}
            <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-transparent bg-clip-text">
              {titleSecond}
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            {description}
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((service, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl shadow-xl bg-gradient-to-br from-[#6C63FF] to-[#5E60CE] text-white backdrop-blur-md border border-white/10 transition-transform duration-300 hover:scale-[1.04] hover:shadow-2xl hover:border-white/20"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center mb-5 text-white text-2xl shadow-md"
                whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>

              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-white/90 mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start text-sm text-white/80"
                  >
                    <span className="mt-1 mr-2 w-2 h-2 bg-white/70 rounded-full shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
