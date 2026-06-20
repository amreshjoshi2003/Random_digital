"use client";

import { motion } from "framer-motion";
import { CheckCircle, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

const pricingPlans = [
  {
    name: "Starter",
    price: "$1,999",
    period: "Starting from",
    description:
      "Perfect for small businesses and startups looking to establish their online presence.",
    features: [
      "Custom Shopify theme setup",
      "Mobile-responsive design",
      "Basic SEO optimization",
      "Payment gateway integration",
      "Product catalog setup (up to 50 products)",
      "Contact form integration",
      "2 weeks delivery",
      "30 days support",
    ],
    popular: false,
    buttonText: "Get Started",
  },
  {
    name: "Growth",
    price: "$3,999",
    period: "Starting from",
    description:
      "Ideal for growing businesses that need advanced features and customizations.",
    features: [
      "Everything in Starter",
      "Advanced theme customization",
      "Custom app integrations",
      "Advanced SEO & marketing setup",
      "Product catalog setup (up to 200 products)",
      "Email marketing integration",
      "Analytics & tracking setup",
      "3 weeks delivery",
      "90 days support",
    ],
    popular: true,
    buttonText: "Most Popular",
  },
  {
    name: "Premium",
    price: "$9,999",
    period: "Starting from",
    description:
      "For enterprises requiring complex functionality and ongoing support.",
    features: [
      "Everything in Growth",
      "Custom app development",
      "Advanced API integrations",
      "Multi-language support",
      "Unlimited product catalog",
      "Custom checkout experience",
      "Performance optimization",
      "4 weeks delivery",
      "6 months support",
    ],
    popular: false,
    buttonText: "Contact Sales",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const PricingSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-indigo-100 rounded-full px-4 py-2 mb-6 shadow-sm"
          >
            <Star className="w-4 h-4 text-indigo-600 animate-pulse" />
            <span className="text-indigo-600 text-sm font-medium">
              Pricing Plans
            </span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Choose the Perfect Plan for{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Your Business
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transparent pricing with no hidden fees. All plans include our
            signature quality, dedicated support, and satisfaction guarantee.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div
                className={`relative h-full rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl backdrop-blur-md border border-gray-100 ${
                  plan.popular ? "ring-2 ring-indigo-500" : ""
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  >
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                      <Star className="w-4 h-4 fill-current" />
                      Most Popular
                    </div>
                  </motion.div>
                )}

                <div className="p-6 sm:p-8 text-center flex flex-col h-full">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mb-4"
                  >
                    <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
                      {plan.price}
                    </span>
                    <div className="text-sm text-gray-500 mt-1">
                      {plan.period}
                    </div>
                  </motion.div>

                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 flex-grow">
                    {plan.description}
                  </p>

                  {/* Button */}
                  <Link href="/contact" className="w-full">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full mb-6 group rounded-lg px-5 py-3 text-sm sm:text-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
                        plan.popular
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90"
                          : "border border-gray-300 text-gray-800 hover:bg-gray-100"
                      }`}
                    >
                      {plan.buttonText}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                  </Link>

                  {/* Features */}
                  <div className="space-y-3 text-left">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.05 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 sm:p-10 shadow-lg"
        >
          <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 max-w-2xl mx-auto leading-relaxed">
            Every business is unique. If none of our standard plans fit your
            needs, let&apos;s discuss a custom solution tailored specifically for
            your requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg text-sm sm:text-lg font-semibold hover:opacity-90 transition-all flex items-center gap-2 group shadow-md"
              >
                Schedule Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-lg text-sm sm:text-lg font-semibold hover:opacity-90 transition-all shadow-md"
              >
                View Add-ons
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
