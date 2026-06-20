"use client";

import { themeColors } from "@/utils/theme";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function IndustryHero({ content, theme = "blue" }) {
  const colors = themeColors[theme] || themeColors.blue;

  return (
    <section className="pt-6 md:pt-20 lg:pt-16 pb-16 md:pb-20 lg:pb-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className={`absolute inset-0 ${colors.gradient}`} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Left Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <motion.div
              className={`inline-block mb-4 px-4 py-1 border ${colors.border} ${colors.accent}`}
              style={{ clipPath: "polygon(0 0, 100% 0%, 95% 100%, 0% 100%)" }}
            >
              {content.badge}
            </motion.div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {content.title.split(" ").map((word, i, arr) =>
                i === arr.length - 2 ? (
                  <span key={i}>
                    <span className={colors.accent}>{word} </span>
                    {arr[arr.length - 1]}
                  </span>
                ) : i !== arr.length - 1 ? (
                  <span key={i} className="text-black">{word} </span>
                ) : (
                  ""
                )
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-gray-800 mb-8 max-w-2xl">
              {content.subtitle}
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={content.primaryButtonLink ||
                    (content.primaryButtonText === "Explore Healthcare Solutions" ? "/healthcare/solutions" :
                      content.primaryButtonText === "Explore Finance Solutions" ? "/finance/solutions" :
                        content.primaryButtonText === "Explore Logistics Solutions" ? "/logistics/solutions" : "#")}
                  className={`text-white ${colors.button} px-6 py-2 flex items-center rounded-md`}
                >
                  {content.primaryButtonText}
                  <FaArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href={content.secondaryButtonLink || "#"}
                  className={`text-white ${colors.buttonOutline} px-6 py-2 flex items-center rounded-md`}
                >
                  {content.secondaryButtonText}
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            {content.stats ? (
              <div className="grid grid-cols-3 gap-4 mt-8">
                {content.stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold ${colors.accent}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-800">{stat.label}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center col-span-3 text-black text-sm font-medium">
                  No stats available.
                </div>
              </div>
            )}
          </motion.div>

          {/* Right-side Image */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative">
              <div className={`absolute -inset-1 bg-gradient-to-r ${colors.primary} rounded-lg blur-xl opacity-30`} />
              <div className="relative rounded-lg overflow-hidden">
                <Image
                  src={content.image || "/placeholder.svg"}
                  alt="Industry illustration"
                  width={800}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
