"use client";

import { motion } from "motion/react";

const themeColors = {
  blue: {
    primary: "from-blue-500 to-cyan-400",
    accent: "text-blue-400",
    iconBg: "bg-blue-500/20",
    iconText: "text-blue-400",
    hover: "hover:bg-blue-500/30",
    gradient:
      "bg-[radial-gradient(circle_at_30%_50%,rgba(56,189,248,0.1),transparent_60%)]",
    bar: "bg-blue-500",
    hoverCard: "hover:bg-blue-50",
  },
  green: {
    primary: "from-emerald-500 to-teal-400",
    accent: "text-emerald-400",
    iconBg: "bg-emerald-500/20",
    iconText: "text-emerald-400",
    hover: "hover:bg-emerald-500/30",
    gradient:
      "bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_60%)]",
    bar: "bg-emerald-500",
    hoverCard: "hover:bg-emerald-50",
  },
  purple: {
    primary: "from-purple-500 to-indigo-400",
    accent: "text-purple-400",
    iconBg: "bg-purple-500/20",
    iconText: "text-purple-400",
    hover: "hover:bg-purple-500/30",
    gradient:
      "bg-[radial-gradient(circle_at_30%_50%,rgba(147,51,234,0.1),transparent_60%)]",
    bar: "bg-purple-500",
    hoverCard: "hover:bg-indigo-50",
  },
};

export default function IndustryBenefits({ content, theme = "blue" }) {
  const colors = themeColors[theme] || themeColors.blue;

  return (
    <section className="py-16 bg-white relative">
      <div className={`absolute inset-0 ${colors.gradient}`} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className={`w-12 h-1 rounded-full ${colors.bar}`} />
              <h3
                className={`font-medium uppercase tracking-wider ${colors.accent}`}
              >
                Benefits
              </h3>
              <div className={`w-12 h-1 rounded-full ${colors.bar}`} />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4">
            {content.title.split(" ").map((word, i, arr) => (
              <span
                key={i}
                className={i === arr.length - 1 ? colors.accent : "text-black"}
              >
                {word}
                {i < arr.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto">{content.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.items.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03, y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`flex items-start rounded-xl p-6 shadow-md transition-all duration-300 bg-white ${colors.hoverCard} hover:shadow-xl`}
            >
              <motion.div
                className={`mt-1 mr-4 p-3 rounded-lg ${colors.iconBg} ${colors.iconText} transition-all duration-300`}
                whileHover={{ scale: 1.15, rotate: 5 }}
              >
                {item.icon}
              </motion.div>
              <div>
                <h3 className="text-lg font-bold mb-1 text-black">
                  {item.title}
                </h3>
                <p className="text-gray-800">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
