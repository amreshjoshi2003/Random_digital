"use client";

import { motion } from "framer-motion";
import { BiSolidZap } from "react-icons/bi";
import { FaCompass, FaLightbulb } from "react-icons/fa";

export default function ResearchHero() {
  const cardStyles = [
    "from-[#ffeedd] to-[#fff6f0]", // Peach
    "from-[#e6f7ff] to-[#f0fbff]", // Blue
    "from-[#eafbea] to-[#f5fff5]", // Mint
    "from-[#fff3cd] to-[#fff9e6]", // Yellow
  ];

  const features = [
    {
      title: "Innovation Labs",
      icon: <FaLightbulb className="h-7 w-7" />,
      desc: "Dedicated spaces for experimentation and ideation",
    },
    {
      title: "Rapid Prototyping",
      icon: <BiSolidZap className="h-7 w-7" />,
      desc: "Quickly test and validate new concepts",
    },
    {
      title: "Technology Exploration",
      icon: <FaCompass className="h-7 w-7" />,
      desc: "Investigating emerging tech opportunities",
    },
    {
      title: "R&D Partnerships",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12h10M12 2v10M22 12h-10M12 22v-10" />
        </svg>
      ),
      desc: "Collaborating with industry leaders and academia",
    },
  ];

  return (
    <section className="pt-32 pb-24 relative overflow-hidden bg-gradient-to-br from-[#fefefe] via-[#f5f7fa] to-[#ffffff] transition-colors duration-500 dark:bg-[#0d0d0d]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,180,120,0.12),transparent_70%)] pointer-events-none" />
      <motion.div
        className="absolute top-40 right-[10%] w-72 h-72 border border-orange-400/20 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-24 left-[8%] w-48 h-48 border border-yellow-400/20 rounded-full"
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          {/* Left Side */}
          <motion.div
            className="lg:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.15 }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div
              className="inline-block mb-4 px-5 py-2 border border-orange-300 text-orange-500 tracking-wide text-sm font-semibold bg-white shadow-sm"
              style={{ clipPath: "polygon(0 0, 100% 0%, 95% 100%, 0% 100%)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              RESEARCH & INNOVATION
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-zinc-800 mb-6"
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.8 }}
            >
              Building the{" "}
              <span className="text-orange-500">Future of Innovation</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-zinc-600 max-w-2xl mb-8"
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.7 }}
            >
              We explore emerging technologies and creative solutions to
              redefine possibilities and push boundaries.
            </motion.p>
          </motion.div>

          {/* Right Side - Cards */}
          <motion.div
            className="lg:w-1/2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-200 to-yellow-100 rounded-2xl blur-2xl opacity-20" />
              <div className="relative bg-white rounded-2xl shadow-lg border border-zinc-100 p-8">
                <div className="grid grid-cols-2 gap-6">
                  {features.map((item, idx) => (
                    <motion.div
                      key={idx}
                      className={`flex flex-col items-center text-center p-4 bg-gradient-to-br ${cardStyles[idx]} rounded-xl border border-zinc-100 shadow-md hover:shadow-lg transition duration-300`}
                      whileHover={{ y: -6, scale: 1.05 }}
                      variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0 },
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-4 text-orange-500 shadow-inner">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold text-zinc-800 mb-1 text-lg">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-600">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
