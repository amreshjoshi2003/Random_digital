"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Brain,
  ShoppingBag,
  Search,
  Megaphone,
  MousePointerClick,
  PenTool,
  FileText,
  Layout,
  Mail,
  LineChart,
  Wrench,
  Film,
  Lightbulb,
} from "lucide-react";

// ✅ Dark mode contrast + readability boosted
const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "Radoms Digital builds SEO-optimized, high-performance websites that reflect your brand and convert visitors into customers.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development for iOS & Android",
    desc: "High-performance mobile apps with modern UI/UX, fast performance, and seamless user experiences.",
  },
  {
    icon: Brain,
    title: "AI Development & Automation Solutions",
    desc: "Automation, chatbots, and AI-driven systems to enhance operations, productivity, and customer experience.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce Development",
    desc: "Fast, secure, and scalable online stores optimized for SEO, conversions, and seamless user experience.",
  },
  {
    icon: Search,
    title: "SEO Services | Radoms Digital",
    desc: "Boost rankings, traffic, and visibility with data-driven SEO strategies.",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    desc: "Grow your audience with platform-specific, data-backed social media strategies.",
  },
  {
    icon: MousePointerClick,
    title: "PPC Advertising",
    desc: "ROI-focused ad campaigns that increase leads, sales, and brand exposure.",
  },
  {
    icon: PenTool,
    title: "Branding & Creative Design",
    desc: "High-impact brand identity and visuals for digital and print platforms.",
  },
  {
    icon: FileText,
    title: "Content Strategy & Copywriting",
    desc: "SEO-optimized content that engages, converts, and strengthens brand authority.",
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    desc: "Clean, intuitive, and user-focused digital experiences.",
  },
  {
    icon: Mail,
    title: "Email & Automation Marketing",
    desc: "Automated campaigns designed to engage, nurture, and convert audiences.",
  },
  {
    icon: LineChart,
    title: "Lead Generation & CRO",
    desc: "Analytics-backed strategies that maximize conversions and ROI.",
  },
  {
    icon: Wrench,
    title: "Website Maintenance & Support",
    desc: "Secure, stable, and up-to-date website & app maintenance.",
  },
  {
    icon: Film,
    title: "Video Editing & Motion Graphics",
    desc: "High-quality videos, promos, and animations to elevate your brand.",
  },
  {
    icon: Lightbulb,
    title: "Consulting & Digital Strategy",
    desc: "Data-driven digital strategies to scale your business effectively.",
  },
];

const RadomsServicesSectionPremium = () => {
  const router = useRouter();
  const handleRedirect = () => router.push("/contact");

  return (
    <section className="relative bg-[#FFFFFF] dark:bg-[#FFFFFF] py-10 px-3 md:px-8 overflow-hidden">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] text-transparent bg-clip-text mb-2">
          Our Expertise
        </h2>
        <p className="text-[#555] dark:text-[#BBBBBB] max-w-xl mx-auto text-sm md:text-base">
          Comprehensive digital solutions to help you grow, engage, and scale.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -8, scale: 1.04, boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              onClick={handleRedirect}
              className="relative cursor-pointer rounded-2xl bg-white dark:bg-white p-5 border border-gray-200 dark:border-[#2F2F2F] transition-all duration-300 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500" />

              <div className="flex flex-col items-start space-y-2 relative z-10">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 250, damping: 15 }}
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] text-white shadow-md"
                >
                  <Icon className="w-6 h-6" />
                </motion.div>

                <h3 className="text-lg font-semibold text-[#1F2937] dark:text-[#1F2937]">
                  {service.title}
                </h3>
                <p className="text-[#555] dark:text-[#555] text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>

              <motion.button
                onClick={handleRedirect}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 250, damping: 14 }}
                className="mt-4 self-start px-4 py-2 text-sm font-medium rounded-full bg-gradient-to-r from-[#E63946] via-[#F77F00] to-[#F9C74F] text-white hover:opacity-90 transition duration-300 relative z-10"
              >
                Book a Free 30-Minute Call
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default RadomsServicesSectionPremium;
