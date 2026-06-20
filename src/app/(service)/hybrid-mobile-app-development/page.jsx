"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaMobileAlt,
  FaExchangeAlt,
  FaPuzzlePiece,
  FaPaintBrush,
  FaShieldAlt,
  FaTools,
  FaCheckCircle,
} from "react-icons/fa";

const services = [
  {
    icon: <FaMobileAlt size={36} className="text-[#00A5B9]" />,
    title: "Custom App Development",
    desc: "Bespoke hybrid mobile apps tailored to your business needs with a seamless user experience.",
  },
  {
    icon: <FaExchangeAlt size={36} className="text-[#F4A300]" />,
    title: "Migration Services",
    desc: "Convert your web or native apps into powerful hybrid applications with minimal effort.",
  },
  {
    icon: <FaPuzzlePiece size={36} className="text-[#00A5B9]" />,
    title: "Plugin & API Integration",
    desc: "We integrate essential third-party services, APIs, and native plugins for richer functionality.",
  },
  {
    icon: <FaPaintBrush size={36} className="text-[#F4A300]" />,
    title: "UX/UI Engineering",
    desc: "Polished, high-converting app interfaces with modern, mobile-first design strategies.",
  },
  {
    icon: <FaShieldAlt size={36} className="text-[#00A5B9]" />,
    title: "App Security",
    desc: "End-to-end security implementation including data encryption and platform hardening.",
  },
  {
    icon: <FaTools size={36} className="text-[#F4A300]" />,
    title: "Ongoing Maintenance",
    desc: "Support, monitor, and optimize your app post-launch with proactive updates and scaling.",
  },
];

const highlights = [
  {
    icon: <FaCheckCircle className="text-green-500" size={28} />,
    title: "One Codebase, Multiple Platforms",
    desc: "Deploy to both iOS and Android simultaneously without duplicating effort.",
  },
  {
    icon: <FaCheckCircle className="text-green-500" size={28} />,
    title: "Cost-Effective Development",
    desc: "Reduce development time and maintenance costs with our hybrid solutions.",
  },
  {
    icon: <FaCheckCircle className="text-green-500" size={28} />,
    title: "Native Performance",
    desc: "Utilize device features like camera, GPS, and more with near-native experience.",
  },
  {
    icon: <FaCheckCircle className="text-green-500" size={28} />,
    title: "Scalable Architecture",
    desc: "Easily scale your app as your business grows without worrying about code fragmentation.",
  },
];

export default function HybridMobileAppDevelopment() {
  return (
    <main className="bg-gradient-to-br from-[#f7f8fc] via-[#e2ecf3] to-[#d1e8e4] text-gray-900 min-h-screen py-16 px-6 sm:px-12 lg:px-32">
      
      {/* Header */}
      <header className="text-center mb-20">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight"
        >
          <span className="text-[#F4A300]">Radoms</span>{" "}
          <span className="text-[#00A5B9]">Digital</span>
        </motion.h1>
        <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
          Build one app for all platforms. Launch faster. Scale smarter.
        </p>
      </header>

      {/* Why Hybrid Apps */}
      <section className="max-w-5xl mx-auto mb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#00A5B9]">Why Hybrid Apps?</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Hybrid mobile apps blend native performance and cross-platform flexibility,
            allowing rapid deployment across iOS and Android from a single codebase.
          </p>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-700 text-base">
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">✅ Unified codebase for Android & iOS</li>
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">🚀 Reduced development cost & time</li>
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">🔌 Native feature integration</li>
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">⚡ Fast updates and bug fixes</li>
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">🔧 Easy maintainability</li>
          <li className="bg-slate-50 p-6 rounded-xl shadow hover:shadow-md transition">📱 Optimized performance across devices</li>
        </ul>
      </section>

      {/* Services Section */}
      <section className="mb-24">
        <h2 className="text-3xl font-bold text-center text-[#F4A300] mb-14">Our Services</h2>
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border border-gray-200 rounded-2xl p-8 text-center shadow hover:shadow-lg transition"
            >
              <div className="mb-4">{s.icon}</div>
              <h3 className="font-semibold text-lg mb-2 text-[#00A5B9]">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Highlights + CTA Button */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#00A5B9] mb-4">
          What You Get With Us
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          We offer end-to-end hybrid app development services tailored to your business needs.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 mb-12">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-slate-100 p-6 rounded-xl border shadow-sm text-left"
            >
              <div className="flex items-center gap-3 mb-2">{item.icon}<h3 className="font-semibold text-lg text-[#F4A300]">{item.title}</h3></div>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact Button */}
        <a
          href="/contact"
          className="inline-block bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-semibold py-3 px-6 rounded-full shadow-md hover:opacity-90 transition duration-300"
        >
          📞 Book a Free 30-Minute Call
        </a>
      </section>
    </main>
  );
}
