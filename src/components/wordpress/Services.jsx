"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link"; // For navigation
import {
  Code2,
  Palette,
  Zap,
  Shield,
  Smartphone,
  Search,
  Settings,
  Headphones,
} from "lucide-react";

export default function Services() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  const services = [
    {
      icon: <Code2 />,
      color: "text-teal-400",
      title: "Custom WordPress Development",
      desc: "Tailored WordPress solutions built from the ground up to match your exact business requirements and brand.",
    },
    {
      icon: <Palette />,
      color: "text-orange-400",
      title: "Theme Design & Development",
      desc: "Beautiful, responsive themes that captivate your audience and provide exceptional user experiences.",
    },
    {
      icon: <Zap />,
      color: "text-yellow-400",
      title: "Plugin Development",
      desc: "Custom plugins to extend WordPress functionality and integrate with third-party services seamlessly.",
    },
    {
      icon: <Shield />,
      color: "text-red-400",
      title: "Security & Maintenance",
      desc: "Comprehensive security audits, regular updates, and proactive maintenance to keep your site secure and running smoothly.",
    },
    {
      icon: <Smartphone />,
      color: "text-cyan-400",
      title: "Mobile Optimization",
      desc: "Fully responsive designs that look and perform perfectly on smartphones, tablets, and desktop devices.",
    },
    {
      icon: <Search />,
      color: "text-blue-400",
      title: "SEO Optimization",
      desc: "On-page SEO optimization, structured data implementation, and performance tuning for better search rankings.",
    },
    {
      icon: <Settings />,
      color: "text-purple-400",
      title: "Performance Optimization",
      desc: "Speed optimization, caching setup, and database optimization to ensure lightning-fast loading times.",
    },
    {
      icon: <Headphones />,
      color: "text-pink-400",
      title: "24/7 Support",
      desc: "Round-the-clock technical support and maintenance to ensure your WordPress site runs without any issues.",
    },
  ];

  return (
    <section className="bg-gray-950 py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Our WordPress Services
          </h2>
          <p className="mt-3 text-gray-400 text-base md:text-lg">
            Comprehensive WordPress solutions designed to elevate your online presence and drive business growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <Link href="/contact">
                <div className="bg-gray-900 rounded-2xl p-6 cursor-pointer transform transition-all duration-300 shadow-md hover:shadow-2xl hover:-translate-y-2 hover:bg-gray-800 group">
                  {/* Icon */}
                  <div className="p-4 rounded-xl inline-flex mb-4 bg-gray-800 group-hover:bg-gray-700 transition-colors duration-300">
                    {React.cloneElement(item.icon, {
                      className: `w-8 h-8 ${item.color} group-hover:text-white transition-colors duration-300`,
                    })}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-white font-semibold text-lg mb-2 transition-colors duration-300 group-hover:text-teal-400">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
