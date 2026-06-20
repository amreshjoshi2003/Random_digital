"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function ResearchCTA({
  titleFirst,
  titleSecond,
  description,
  btn,
  btnUrl,
}) {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#f5f5f5]  relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.2),transparent_70%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto bg-gray-50 backdrop-blur-sm rounded-lg border border-zinc-800 p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="w-16 h-16 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-500 mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2v8"></path>
                <path d="m4.93 10.93 1.41 1.41"></path>
                <path d="M2 18h2"></path>
                <path d="M20 18h2"></path>
                <path d="m19.07 10.93-1.41 1.41"></path>
                <path d="M22 22H2"></path>
                <path d="m16 6-4 4-4-4"></path>
                <path d="M16 18a4 4 0 0 0-8 0"></path>
              </svg>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            {titleFirst} <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto mb-8">{description}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href="/contact">
                <button className="bg-green-500 hover:bg-green-600 text-white text-lg px-4 md:px-8 py-2 md:py-6 rounded-lg h-auto flex items-center">
                  Contact With Us
                  <FaArrowRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link href={btnUrl}>
                <button className="border-orange-500/50 bg-green-500 text-white hover:bg-green-600 text-lg px-4 md:px-8 py-2 md:py-6 rounded-lg h-auto">
                  {btn}
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
