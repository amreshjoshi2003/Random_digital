"use client";

import { motion } from "framer-motion";

const themeColors = {
  blue: {
    primary: "from-blue-500 to-cyan-400",
    accent: "text-blue-400",
    iconBg: "bg-blue-500/10",
    iconText: "text-blue-400",
    hover: "hover:border-blue-400",
    shadowLight: "0 12px 40px rgba(56, 189, 248, 0.2)",
    shadowDark: "0 12px 40px rgba(56, 189, 248, 0.1)",
    gradientLight:
      "bg-[radial-gradient(circle_at_70%_50%,rgba(56,189,248,0.08),transparent_50%)]",
    gradientDark:
      "bg-[radial-gradient(circle_at_70%_50%,rgba(56,189,248,0.1),transparent_60%)]",
    bar: "bg-blue-500",
  },
};

export default function IndustrySolutions({ content, theme = "blue" }) {
  const colors = themeColors[theme] || themeColors.blue;

  return (
    <section className="pt-2 sm:pt-20 pb-20 relative overflow-hidden bg-white dark:bg-[#0b0f19] transition-colors duration-300">
      {/* Background Gradient */}
      <div className={`absolute inset-0 hidden dark:block ${colors.gradientDark}`} />
      <div className={`absolute inset-0 block dark:hidden ${colors.gradientLight}`} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <div className={`w-12 h-1 rounded-full ${colors.bar}`} />
            <h3 className={`uppercase text-sm font-semibold tracking-widest ${colors.accent}`}>
              Solutions
            </h3>
            <div className={`w-12 h-1 rounded-full ${colors.bar}`} />
          </div>

          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            {content.title.split(" ").map((word, i, arr) => (
              <span key={i} className={i === arr.length - 1 ? colors.accent : ""}>
                {word}
                {i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Cards with responsive spacing */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-10">
          {content.items.map((item, index) => (
            <motion.div
              key={index}
              className={`relative group bg-white/20 dark:bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 ease-in-out ${colors.hover}`}
              style={{
                boxShadow:
                  typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches
                    ? colors.shadowDark
                    : colors.shadowLight,
              }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <motion.div
                className={`w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-xl ${colors.iconBg} ${colors.iconText} mb-5 text-2xl sm:text-3xl`}
                whileHover={{ rotate: [0, -6, 6, -4, 4, 0] }}
                transition={{ duration: 0.6 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                {item.description}
              </p>
              <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
