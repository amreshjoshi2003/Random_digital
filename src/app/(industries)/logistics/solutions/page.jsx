// ✅ This is the corrected version of: src/app/(industries)/finance/solutions/page.jsx

"use client";

import { motion } from "framer-motion";
import { financeContent } from "@/data/industries/finance/index";
import Link from "next/link";

export default function FinanceSolutions() {
  return (
    <div className="bg-white text-gray-900 font-sans">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-[#1e293b] to-[#0f172a] text-white">
        <div className="container mx-auto px-4 text-center max-w-5xl">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Premium <span className="text-blue-400">Fintech Solutions</span>
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Empowering finance, banking, and payments with secure and intelligent digital infrastructure.
          </motion.p>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">Our Fintech Capabilities</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto">
              Seamless solutions that scale. Built for modern digital institutions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {financeContent.solutions.items.map((solution, index) => (
              <motion.div
                key={index}
                className="bg-white border border-gray-200 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-blue-500 text-3xl mb-4">{solution.icon}</div>
                <h3 className="text-lg sm:text-xl font-medium mb-2">{solution.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">Why Financial Brands Trust Us</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto">
              Smart tools, secure platforms, and smooth experiences for your clients.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
            {financeContent.benefits.items.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex gap-4 items-start bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-blue-500 text-2xl">{benefit.icon}</div>
                <div>
                  <h3 className="text-base sm:text-lg font-medium mb-1">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#f9fafb]">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-4">Proven Results</h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto">
              Real impact, real metrics. Trusted by high-growth fintechs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {financeContent.hero.stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center"
              >
                <div className="text-3xl sm:text-4xl font-bold text-blue-700 mb-2">{stat.value}</div>
                <p className="text-gray-600 text-sm sm:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#1e3a8a] via-[#1e40af] to-[#0f172a] text-white">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold mb-4">
            Let’s Transform Your Financial Services
          </h2>
          <p className="text-gray-200 text-base sm:text-lg mb-8 max-w-xl mx-auto">
            Schedule a discovery call with our fintech experts and explore a premium solution roadmap tailored to you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 px-6 py-3 rounded-lg font-medium shadow-md hover:bg-gray-100 transition"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
