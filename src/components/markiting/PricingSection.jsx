"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const plans = [
  {
    name: "Starter Plan",
    description:
      "Ideal for startups and small businesses looking to boost online visibility through SEO and social media marketing.",
    monthly: "$1,499",
    yearly: "$14,999",
    features: [
      "Basic SEO optimization for better Google ranking",
      "Social media management (Facebook & Instagram)",
      "Keyword research & competitor analysis",
      "Monthly performance reports",
      "Content strategy calendar",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Growth Plan",
    description:
      "Best for growing companies aiming for stronger brand awareness, paid advertising, and advanced SEO campaigns.",
    monthly: "$2,999",
    yearly: "$29,999",
    features: [
      "Everything in Starter Plan",
      "Full social media marketing (All major platforms)",
      "Google Ads & Meta Ads campaign management",
      "Advanced analytics & lead tracking dashboard",
      "Weekly strategy calls with experts",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise Plan",
    description:
      "Perfect for established brands needing a custom digital marketing strategy, automation, and 24/7 support.",
    monthly: "Custom",
    yearly: "Custom",
    features: [
      "Everything in Growth Plan",
      "Dedicated account manager",
      "Custom digital strategy & content roadmap",
      "Marketing automation & AI tools",
      "Unlimited revisions",
      "24/7 premium support",
    ],
    popular: false,
  },
];

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section
      className="relative bg-white text-gray-900 py-20 px-6 sm:px-10 lg:px-20"
      id="digital-marketing-pricing"
    >
      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Transparent & Affordable{" "}
            <span className="text-blue-600">Digital Marketing Pricing</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Explore our <strong>SEO and social media marketing plans</strong> designed to fit your
            business goals and budget. Drive traffic, increase conversions, and grow your brand
            with proven, data-driven marketing strategies.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-14">
          <div className="flex items-center bg-gray-200 border border-gray-300 rounded-full p-1 shadow-md">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all ${
                !isYearly
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm sm:text-base font-semibold transition-all ${
                isYearly
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Yearly{" "}
              <span className="ml-1 text-xs text-green-600">Save 15%</span>
            </button>
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative group rounded-2xl bg-white border p-8 sm:p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular
                  ? "border-blue-500 shadow-md shadow-blue-100"
                  : "border-gray-300 hover:border-blue-400"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute -top-4 px-5 py-1 text-sm font-semibold bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-full shadow-lg">
                  Most Popular
                </span>
              )}

              {/* Plan Title */}
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-4">
                {plan.description}
              </p>

              {/* Price */}
              <p className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-6">
                {isYearly ? plan.yearly : plan.monthly}
                <span className="text-lg text-gray-500 font-medium ml-1">
                  {plan.monthly !== "Custom" &&
                    (isYearly ? "/year" : "/month")}
                </span>
              </p>

              {/* Features */}
              <ul className="space-y-3 text-gray-700 text-sm sm:text-base flex-1">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-start text-left"
                  >
                    <CheckCircle2
                      className="text-blue-600 mr-2 flex-shrink-0"
                      size={20}
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="/contact"
                className={`mt-8 w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-900"
                }`}
              >
                Get Started Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
