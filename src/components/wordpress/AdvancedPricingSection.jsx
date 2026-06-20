"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link"; // Use this if you are using Next.js

export default function AdvancedPricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "$9,99",
      period: "per project",
      description: "Perfect for small businesses and personal websites",
      features: [
        "Custom WordPress Theme",
        "Responsive Design",
        "Basic SEO Setup",
        "Contact Form",
        "Social Media Integration",
        "3 Months Support",
        "Speed Optimization",
        
      ],
      buttonText: "Get Started",
      popular: false,
    },
    {
      name: "Professional",
      price: "$1,499",
      period: "per project",
      description: "Ideal for growing businesses and e-commerce",
      features: [
        "Everything in Starter",
        "Advanced Custom Fields",
        "E-commerce Integration",
        "Custom Plugin Development",
        "Advanced SEO",
        "6 Months Support",
        "Performance Monitoring",
        "Database Optimization",
        "Content Management Training",
      ],
      buttonText: "Get Started",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "$1,999",
      period: "per project",
      description: "For large organizations with complex requirements",
      features: [
        "Everything in Professional",
        "Multi-site Setup",
        "Custom API Development",
        "Advanced Security Features",
        "Performance Analytics",
        "12 Months Support",
        "Priority Support",
        "Server Setup & Config",
        "Team Training",
        "Monthly Consultations",
      ],
      buttonText: "Contact Us",
      popular: false,
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-950 py-24 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
        <motion.h2
          className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4"
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Transparent Pricing
        </motion.h2>
        <motion.p
          className="text-gray-700 dark:text-gray-400 mb-16 text-lg sm:text-xl max-w-3xl mx-auto"
          initial="hidden"
          whileInView="show"
          variants={fadeUp}
          viewport={{ once: true }}
        >
          Choose the perfect plan for your WordPress project. No hidden fees, no surprises – just exceptional value and results.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan, idx) => (
            <Link href="/contact" key={idx} className="group">
              <motion.div
                className="relative rounded-3xl p-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md text-gray-900 dark:text-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-200 dark:border-gray-800"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                viewport={{ once: true }} // animate only once
              >
                {plan.popular && (
                  <motion.span
                    className="absolute -top-5 right-5 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-2 rounded-full shadow-lg"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    viewport={{ once: true }}
                  >
                    Most Popular
                  </motion.span>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-5xl font-extrabold mb-2">{plan.price}</div>
                <div className="text-sm mb-4 text-gray-600 dark:text-gray-400">{plan.period}</div>
                <p className="mb-8 text-gray-700 dark:text-gray-400">{plan.description}</p>

                <ul className="space-y-4 text-left mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.2 }}
                      viewport={{ once: true }} // features animate only once
                    >
                      <Check className="w-5 h-5 text-[#F4A300]" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Button also clickable */}
                <button
                  type="button"
                  className="w-full py-4 rounded-lg font-semibold text-white bg-gradient-to-br from-[#F4A300] to-[#FF4E50] hover:from-[#FF4E50] hover:to-[#F4A300] shadow-lg transition-all duration-300"
                >
                  {plan.buttonText}
                </button>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
