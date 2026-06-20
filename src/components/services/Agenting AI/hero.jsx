'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'Customer Service Agent',
    status: 'Active',
    statusColor: 'text-green-400',
    data: '1,247 tickets resolved',
  },
  {
    title: 'Sales Assistant',
    status: 'Active',
    statusColor: 'text-green-400',
    data: '$2.3M pipeline generated',
  },
  {
    title: 'Data Analyst',
    status: 'Processing',
    statusColor: 'text-blue-400',
    data: '15,432 insights delivered',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const Hero = () => {
  return (
    <section className="pt-20 pb-16 bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="inline-flex items-center bg-blue-900 text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-sm">
              <Bot className="h-4 w-4 mr-2" />
              Enterprise AI Agent Development
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Transform Your Business with{' '}
              <span className="text-blue-400">Intelligent AI Agents</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
              Deploy custom AI agents that automate complex workflows, enhance customer
              experiences, and drive measurable business results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center transition-transform transform hover:scale-105 shadow-lg"
              >
                Start Your AI Transformation
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>

              <Link href="/contact">
                <button
                  className="border-2 border-blue-400 text-blue-300 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200"
                >
                  Schedule Consultation
                </button>
              </Link>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                No setup fees
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                30-day guarantee
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                Enterprise-grade security
              </div>
            </div>
          </motion.div>

          {/* Right Content - 3D Animated Card */}
          <motion.div
            initial={{ opacity: 0, rotateY: "45deg", scale: 0.8 }}
            whileInView={{ opacity: 1, rotateY: "0deg", scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="perspective-[1000px] w-full max-w-md mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotateY: "5deg" }}
              transition={{ type: 'spring', stiffness: 200, damping: 10 }}
              className="bg-gradient-to-br from-blue-700 to-purple-700 rounded-2xl p-8 text-white shadow-2xl transform duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">AI Agent Dashboard</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
              </div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.25,
                    },
                  },
                }}
                className="space-y-4"
              >
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, y: 30, scale: 0.95 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { duration: 0.6, ease: 'easeOut' },
                      },
                    }}
                    className="bg-white/10 p-4 rounded-lg shadow-md backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm opacity-90">{feature.title}</span>
                      <span className={`text-sm font-medium ${feature.statusColor}`}>
                        {feature.status}
                      </span>
                    </div>
                    <p className="text-2xl font-bold">{feature.data}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
