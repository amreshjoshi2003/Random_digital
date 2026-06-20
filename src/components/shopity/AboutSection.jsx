"use client";

import { motion } from "framer-motion";
import { CheckCircle, Users, Award, Clock, Smile } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Expert Team",
      description: "Certified Shopify developers with 5+ years of experience",
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "500+ successful projects with measurable ROI",
    },
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising quality",
    },
    {
      icon: Smile,
      title: "Customer Satisfaction",
      description: "99% client retention and glowing feedback",
    },
  ];

  const benefits = [
    "Custom Shopify theme development from scratch",
    "Advanced app integrations and custom functionalities",
    "Performance optimization for faster loading times",
    "SEO-optimized structure for better search rankings",
    "Mobile-first responsive design approach",
    "Ongoing support and maintenance services",
  ];

  const stats = [
    { label: "Projects Completed", value: 500 },
    { label: "Satisfied Clients", value: 450 },
    { label: "Speedy Deliveries", value: 98 },
    { label: "Ongoing Support", value: 24 },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      className="py-24 bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-[#020617]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <motion.div
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#0EA5E9]/10 to-[#FF6B00]/10 rounded-full px-4 py-2 mb-6"
              variants={itemVariants}
            >
              <Users className="w-4 h-4 text-[#0EA5E9]" />
              <span className="text-[#0EA5E9] text-sm font-medium">
                About Radoms Digital
              </span>
            </motion.div>

            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              variants={itemVariants}
            >
              Why Choose Us for Your{" "}
              <span className="bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#0EA5E9] bg-clip-text text-transparent">
                Shopify Success
              </span>
            </motion.h2>

            <motion.p
              className="text-lg text-gray-300 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              At{" "}
              <span className="font-semibold text-white">Radoms Digital</span>, we
              specialize in transforming businesses through expert Shopify
              development. Our team combines technical excellence with deep
              e-commerce knowledge to deliver solutions that not only look
              stunning but also drive real business growth.
            </motion.p>

            <motion.div className="space-y-4 mb-8" variants={containerVariants}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  variants={itemVariants}
                >
                  <CheckCircle className="w-5 h-5 text-[#0EA5E9] flex-shrink-0 mt-1" />
                  <span className="text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#0EA5E9] text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-[#0EA5E9]/40 transition-all duration-300"
              variants={itemVariants}
            >
              Schedule a Demo
            </motion.a>
          </motion.div>

          {/* Right Features & Stats */}
          <motion.div variants={containerVariants} className="space-y-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-[#111827]/40 backdrop-blur-xl border border-[#ffffff10] rounded-2xl p-6 shadow-lg hover:shadow-[#0EA5E9]/40 transition-all duration-300 hover:scale-105"
                variants={itemVariants}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-tr from-[#FF6B00] via-[#FF8C42] to-[#0EA5E9] rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-r from-[#FF6B00] via-[#FF8C42] to-[#0EA5E9] rounded-2xl p-6 text-white shadow-lg flex flex-col items-center justify-center hover:scale-105 hover:shadow-lg hover:shadow-[#0EA5E9]/40 transition-all duration-300"
                  variants={itemVariants}
                >
                  <div className="text-3xl font-bold mb-1 drop-shadow-lg">
                    {stat.value}+
                  </div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;
