"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TechStackSection({ titleFirst, titleSecond, desciption, data }) {
  const [expanded, setExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="tech-stack"
      className={`${
        isMobile ? "pt-8 pb-20" : "py-24"
      } bg-gradient-to-b from-[#fcfeff] to-[#f5f5f5] text-black relative`}
    >
      {/* Soft glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(249,115,22,0.08),transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 tracking-tight">
            {titleFirst} <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{desciption}</p>
        </motion.div>

        {/* Grid Wrapper */}
        <div
          className={`transition-all duration-500 ${
            isMobile && !expanded
              ? "max-h-[200px] overflow-hidden"
              : "max-h-full"
          } sm:max-h-full sm:overflow-visible`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-white/90 border border-white/40 rounded-xl p-5 shadow-md"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              >
                <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
                <div className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="bg-white px-4 py-2 text-gray-700 text-sm border rounded shadow-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Read More Button (Only on Mobile) */}
        {isMobile && !expanded && (
          <div className="text-center mt-6">
            <button
              onClick={() => setExpanded(true)}
              className="px-5 py-2 bg-orange-500 text-white text-sm rounded-full shadow hover:bg-orange-600 transition"
            >
              Read More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
