"use client";
import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  FaSearch,
  FaUsers,
  FaBullhorn,
  FaPenFancy,
  FaPalette,
  FaChartLine,
  FaEnvelope,
  FaMobileAlt,
  FaVideo,
  FaShoppingCart,
  FaUserTie,
  FaRocket,
} from "react-icons/fa";

const services = [
  {
    icon: <FaSearch size={22} />,
    title: "SEO Optimization",
    description:
      "Improve your Google rankings with advanced SEO strategies that drive long-term organic traffic and increase online visibility.",
  },
  {
    icon: <FaUsers size={22} />,
    title: "Social Media Marketing",
    description:
      "Build an engaged audience and strengthen your brand presence across all major social media platforms.",
  },
  {
    icon: <FaBullhorn size={22} />,
    title: "Paid Advertising (PPC)",
    description:
      "Get measurable ROI with precision-targeted campaigns across Google Ads, Meta, and LinkedIn Ads.",
  },
  {
    icon: <FaPenFancy size={22} />,
    title: "Content Marketing",
    description:
      "Engage your audience with storytelling-driven blogs, articles, and creative campaigns that build authority.",
  },
  {
    icon: <FaPalette size={22} />,
    title: "Brand Strategy & Design",
    description:
      "Create a consistent and impactful brand identity that stands out and connects emotionally with your audience.",
  },
  {
    icon: <FaChartLine size={22} />,
    title: "Analytics & Performance Tracking",
    description:
      "Monitor growth with detailed analytics and actionable insights for continuous campaign improvement.",
  },
  {
    icon: <FaEnvelope size={22} />,
    title: "Email Marketing",
    description:
      "Build loyalty and boost conversions through personalized and high-performing email campaigns.",
  },
  {
    icon: <FaMobileAlt size={22} />,
    title: "Mobile Marketing",
    description:
      "Reach customers directly on mobile devices with optimized campaigns and responsive design strategies.",
  },
  {
    icon: <FaVideo size={22} />,
    title: "Video Marketing",
    description:
      "Deliver your message through creative video ads, explainers, and social videos that captivate your audience.",
  },
  {
    icon: <FaShoppingCart size={22} />,
    title: "E-commerce Marketing",
    description:
      "Boost sales with tailored marketing strategies for online stores, marketplaces, and D2C brands.",
  },
  {
    icon: <FaUserTie size={22} />,
    title: "Influencer Marketing",
    description:
      "Collaborate with trusted influencers to expand your reach and gain authentic engagement.",
  },
  {
    icon: <FaRocket size={22} />,
    title: "Conversion Rate Optimization (CRO)",
    description:
      "Maximize conversions through user experience testing, optimized landing pages, and data-backed improvements.",
  },
];

const Services = () => {
  const router = useRouter();
  const handleClick = () => router.push("/contact");

  return (
    <section
      id="services"
      className="relative bg-white text-gray-900 py-20 px-6 md:px-12 lg:px-20"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-16">
        {/* Section Heading */}
        <motion.div
          className="text-center max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Our <span className="text-[#007BFF]">Digital Marketing Services</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg md:text-xl">
            Explore our result-oriented services crafted to help your business grow,
            engage, and convert customers effectively.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full">
          {services.map((service, index) => (
            <motion.div
              key={index}
              onClick={handleClick}
              className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#007BFF]/10 text-[#007BFF] mb-5 group-hover:bg-[#007BFF] group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-[#007BFF] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
