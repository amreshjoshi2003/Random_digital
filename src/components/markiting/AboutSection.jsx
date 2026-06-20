"use client";
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Briefcase, Star } from "lucide-react";

const AboutSection = () => {
  const features = [
    "5+ years of global digital expertise",
    "Award-winning creative and analytics team",
    "AI-powered, data-driven marketing solutions",
    "Transparent performance tracking and ROI insights",
  ];

  return (
    <section className="relative overflow-hidden bg-white text-gray-900 py-20 px-6 md:px-12 lg:px-20">
      {/* Soft background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
        {/* Left Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Empowering Global Brands with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
              Data-Driven Digital Solutions
            </span>
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-5">
            At <span className="font-semibold text-blue-600">Radoms Digital</span>, 
            we’re a <strong>global digital solutions company</strong> dedicated to 
            transforming businesses through <strong>data, innovation, and technology</strong>. 
            Our expert teams deliver <strong>integrated strategies</strong> that blend creativity, 
            analytics, and performance for measurable growth across international markets.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-10">
            Partnering with <strong>enterprises, startups, and global brands</strong>, 
            we craft <strong>future-ready ecosystems</strong> powered by data intelligence, 
            digital marketing, and product innovation.  
            Every project is designed to inspire trust, drive engagement, 
            and create long-term impact.
          </p>

          <motion.ul
            className="space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {features.map((item, index) => (
              <motion.li
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="flex items-center text-gray-800 text-lg"
              >
                <CheckCircle2 className="text-blue-600 mr-3 flex-shrink-0" size={22} />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Right Section — Leadership Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative bg-white border border-gray-200 rounded-3xl shadow-lg p-10 flex flex-col items-center justify-center text-center hover:shadow-2xl transition-shadow duration-500"
        >
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500/40 mb-6 shadow-md">
            <img
              src="/coreteam/amreshjoshi.jpg"
              alt="Amresh Joshi - Marketing & Data Strategy Manager at Radoms Digital"
              className="w-full h-full object-cover"
            />
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold text-blue-600">
            Amresh Joshi
          </h3>
          <p className="text-gray-600 text-base mb-2">
            Marketing & Data Strategy Manager – Radoms Digital
          </p>

          <div className="flex items-center justify-center mb-6 text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
          </div>

          <p className="text-gray-700 max-w-md leading-relaxed mb-6">
            With over 5 years of experience in <strong>data analytics, global marketing, and strategy</strong>, 
            Amresh leads teams at <span className="font-semibold text-blue-600">Radoms Digital</span> 
            to design intelligent, <strong>data-powered campaigns</strong> that scale brands 
            across industries. His leadership bridges creativity and performance, 
            driving innovation worldwide.
          </p>

          <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
            <Briefcase className="text-blue-600" size={18} />
            <span>5+ Years in Global Strategy & Analytics</span>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 text-center w-full">
            <div>
              <p className="text-3xl font-bold text-gray-900">120+</p>
              <p className="text-sm text-gray-500">Projects Delivered</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">98%</p>
              <p className="text-sm text-gray-500">Client Retention</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">50+</p>
              <p className="text-sm text-gray-500">Global Awards</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
