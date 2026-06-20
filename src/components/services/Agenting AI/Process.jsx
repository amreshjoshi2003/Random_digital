'use client';
import React from 'react';
import { MessageCircle, Settings, Rocket, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      icon: MessageCircle,
      title: 'Discovery & Consultation',
      description:
        'We analyze your business needs, current processes, and identify the best AI agent opportunities.',
      duration: 'Week 1',
      deliverables: [
        'Business requirements analysis',
        'Technical feasibility study',
        'ROI projection',
        'Project roadmap',
      ],
    },
    {
      icon: Settings,
      title: 'Design & Development',
      description:
        'Our expert team develops and trains your custom AI agents using cutting-edge technology.',
      duration: 'Weeks 2-3',
      deliverables: [
        'AI model development',
        'Integration architecture',
        'Security implementation',
        'Quality assurance testing',
      ],
    },
    {
      icon: Rocket,
      title: 'Deployment & Launch',
      description:
        'Seamless integration with your existing systems and comprehensive team training.',
      duration: 'Week 4',
      deliverables: [
        'System integration',
        'User training',
        'Go-live support',
        'Performance monitoring setup',
      ],
    },
    {
      icon: BarChart,
      title: 'Optimization & Support',
      description:
        'Continuous monitoring, optimization, and 24/7 support to ensure maximum performance.',
      duration: 'Ongoing',
      deliverables: [
        'Performance analytics',
        'Continuous optimization',
        '24/7 technical support',
        'Regular updates',
      ],
    },
  ];

  return (
    <section
      id="process"
      className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-black dark:to-gray-900 text-gray-900 dark:text-white transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-extrabold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent drop-shadow-md">
            Our Proven Development Process
          </h2>
          <p className="text-xl mt-4 text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            From consultation to deployment, we follow a structured approach that ensures your AI agents deliver maximum value from day one.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group flex flex-col lg:flex-row items-start lg:items-center 
                bg-white/70 dark:bg-white/5 
                border border-gray-200 dark:border-white/10 
                rounded-2xl p-8 shadow-xl backdrop-blur-lg 
                transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="flex items-center mb-6 lg:mb-0 lg:mr-10">
                <div className="bg-gradient-to-br from-orange-500 to-pink-500 p-4 rounded-xl mr-4 shadow-lg transition-transform group-hover:rotate-6">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <div className="lg:hidden">
                  <div className="text-sm font-semibold text-orange-500 uppercase tracking-wide">
                    {step.duration}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="hidden lg:block mb-2">
                  <div className="text-sm font-semibold text-orange-500 uppercase tracking-wide">
                    {step.duration}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{step.title}</h3>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">{step.description}</p>

                <div className="grid md:grid-cols-2 gap-3">
                  {step.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step number */}
              <div className="hidden lg:block text-right ml-10">
                <div className="text-4xl font-bold text-orange-500">0{index + 1}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Step</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl p-12 text-center shadow-2xl transition-all duration-300 
            bg-gradient-to-r from-[#ff6a00] via-[#ff3cac] to-[#784ba0] 
            hover:shadow-pink-400/40 hover:scale-[1.01]"
        >
          <h3 className="text-4xl font-extrabold mb-4 text-white drop-shadow-md">
            Ready to Get Started?
          </h3>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Transform your business in just 4 weeks. Schedule your free consultation today and discover how AI agents can revolutionize your operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold 
                transition-transform transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your AI Journey
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 
                rounded-lg font-semibold transition-transform transform hover:scale-105 shadow-lg"
            >
              Download Process Guide
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
