"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaChevronUp, FaChevronDown } from "react-icons/fa";
import { Tilt } from "react-tilt";
import { useState, useEffect } from "react";

export default function HeroSection({ captions, title, description, data }) {
  const [expandedCard, setExpandedCard] = useState(null);
  const [showCardsMobile, setShowCardsMobile] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    collapsed: { height: "300px" },
    expanded: { height: "auto", minHeight: "380px" },
  };

  const getLinkPath = (title) => {
    if (!title) return "/services";
    const lower = title.toLowerCase();
    if (lower.includes("android")) return "/android-application-development";
    if (lower.includes("native")) return "/mobile-application-development";
    if (lower.includes("ios")) return "/ios-application-development";
    if (lower.includes("tech") || lower.includes("stack")) return "/software-development";
    if (lower.includes("fast") || lower.includes("delivery")) return "/agenting-ai";
    return "/services";
  };

  const handleCardClick = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section className="pt-10 md:pt-32 pb-24 relative overflow-hidden bg-gradient-to-b from-[#0052cc] to-[#007fff]">
      <div className="absolute inset-0 z-0">
        <div className="absolute w-[700px] h-[700px] bg-white/10 rounded-full blur-[200px] top-[-200px] left-[-150px]" />
        <div className="absolute w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] bottom-[-100px] right-[-100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-white">
        <motion.div
          className="max-w-5xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={textVariants}
            className="inline-block mb-4 px-6 py-2 rounded-full bg-white/20 text-white font-medium shadow-sm"
          >
            {captions}
          </motion.div>

          <motion.h1
            variants={textVariants}
            className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight"
          >
            {title}
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-3xl mx-auto"
          >
            {description}
          </motion.p>

          <motion.div
            variants={textVariants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/contact">
                <button className="bg-white text-blue-700 hover:bg-blue-200 text-lg px-6 py-3 md:px-8 md:py-4 rounded-xl shadow-lg transition duration-300 flex items-center justify-center gap-2">
                  Let&apos;s build your app <FaArrowRight />
                </button>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/portfolio">
                <button className="border-2 border-white text-white hover:bg-white hover:text-blue-700 text-lg px-6 py-3 md:px-8 md:py-4 rounded-xl transition duration-300">
                  View Our Work
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {isMobile && (
          <div className="mt-6 text-center md:hidden">
            <button
              onClick={() => setShowCardsMobile(!showCardsMobile)}
              className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-yellow-500 hover:to-pink-500 text-white font-semibold px-6 py-3 rounded-xl transition duration-500 shadow-md flex items-center justify-center gap-2 mx-auto"
            >
              {showCardsMobile ? "Show Less" : "Read More"} {showCardsMobile ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </div>
        )}

        <AnimatePresence>
          {(!isMobile || showCardsMobile) && (
            <motion.div
              key="card-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`${
                isMobile ? 'mt-2' : 'mt-20'
              } grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-300`}
              variants={containerVariants}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {data.map((item, index) => (
                <Tilt key={index} options={{ max: 15, scale: 1.02, speed: 400 }}>
                  <motion.div
                    variants={cardVariants}
                    animate={expandedCard === index ? "expanded" : "collapsed"}
                    className={`w-full max-w-sm mx-auto bg-white/10 backdrop-blur-xl text-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-white/20 transition-all duration-300 hover:border-cyan-300 hover:-translate-y-2 flex flex-col cursor-pointer ${
                      expandedCard === index ? 'border-cyan-300' : ''
                    }`}
                    onClick={() => handleCardClick(index)}
                  >
                    <div className="mb-4 p-3 bg-white/10 border border-white/20 backdrop-blur rounded-xl inline-block text-cyan-300 text-3l shadow-inner">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-white/80">{item.description}</p>

                    <AnimatePresence>
                      {expandedCard === index && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4"
                        >
                          <p className="text-white/90 mb-4">
                            {item.expandedDescription ||
                              `Discover our ${item.title} solutions and how we can help your business grow with innovative technology.`}
                          </p>
                          <Link
                            href={item.link || getLinkPath(item.title)}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button className="mt-auto bg-cyan-500/20 hover:bg-cyan-500/40 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2">
                              More Info <FaArrowRight size={14} />
                            </button>
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Tilt>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
