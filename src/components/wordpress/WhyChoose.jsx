"use client";
import React from "react";
import { Trophy, Users, Clock, Target, Star, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function WhyChoose() {
  const router = useRouter();

  const features = [
    { icon: <Trophy />, title: "Industry Expertise", desc: "10+ years of WordPress experience with hundreds of projects." },
    { icon: <Users />, title: "Dedicated Team", desc: "Certified developers and designers focused on your success." },
    { icon: <Clock />, title: "Rapid Turnaround", desc: "Most projects completed within 2-4 weeks." },
    { icon: <Target />, title: "Results-Driven Approach", desc: "Optimized websites to drive business growth." },
    { icon: <Star />, title: "Quality Assurance", desc: "Strict QA for seamless performance." },
    { icon: <Shield />, title: "Secure & Scalable", desc: "Top-tier security and scalable architecture." },
  ];

  const highlights = [
    { icon: <Trophy />, title: "Proven Track Record", desc: "500+ successful projects across industries." },
    { icon: <Users />, title: "Award-Winning Team", desc: "Recognized expertise in WordPress development." },
    { icon: <Star />, title: "Client Satisfaction", desc: "Long-term partnerships and exceptional feedback." },
  ];

  const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

  return (
    <section className="bg-gray-950 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left Column */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Why Choose Our WordPress Services?
            </h2>
            <p className="text-gray-400 mb-6 text-base sm:text-lg leading-relaxed">
              We craft WordPress websites that are beautiful, fast, and conversion-focused. Our team combines technical expertise with creative design to deliver measurable results.
            </p>

            {/* Our Approach */}
            <div className="mb-6">
              <h3 className="text-white font-semibold text-lg sm:text-xl mb-2">Our Approach</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                We start by understanding your business goals, then craft a strategy that ensures your website not only looks amazing but also drives growth. Each project goes through rigorous design, development, and QA phases.
              </p>
            </div>

            {/* Why We Stand Out */}
            <div className="mb-6">
              <h3 className="text-white font-semibold text-lg sm:text-xl mb-2">Why We Stand Out</h3>
              <ul className="text-gray-400 text-sm sm:text-base space-y-2 list-disc list-inside">
                <li>Expert team with 10+ years of WordPress experience</li>
                <li>Rapid project delivery without compromising quality</li>
                <li>Results-driven solutions tailored to your business</li>
                <li>Top-tier security and scalable architecture</li>
              </ul>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="flex flex-col items-center">
                <div className="text-purple-500 text-2xl font-bold">500+</div>
                <div className="text-gray-400 text-xs sm:text-sm text-center">Projects Completed</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-pink-500 text-2xl font-bold">300+</div>
                <div className="text-gray-400 text-xs sm:text-sm text-center">Satisfied Clients</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-indigo-500 text-2xl font-bold">10+</div>
                <div className="text-gray-400 text-xs sm:text-sm text-center">Years of Experience</div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-6">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-start gap-4 cursor-pointer hover:translate-x-1 transition-transform duration-300"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.15, duration: 0.5 }}
                  viewport={{ once: true }}
                  onClick={() => router.push("/contact")}
                >
                  <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg transition-shadow hover:shadow-2xl">
                    {React.cloneElement(item.icon, { className: "w-6 h-6 sm:w-7 sm:h-7 text-white" })}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-base sm:text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm sm:text-base">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                className="bg-gray-900 rounded-3xl p-6 sm:p-8 text-center cursor-pointer transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                onClick={() => router.push("/contact")}
              >
                <div className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  {React.cloneElement(item.icon, { className: "w-6 h-6 sm:w-7 sm:h-7 text-white" })}
                </div>
                <h4 className="text-white font-semibold mb-2 sm:mb-3 text-base sm:text-lg">{item.title}</h4>
                <p className="text-gray-400 text-sm sm:text-base">{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
