"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function ServicesSection({
  caption,
  titleFirst,
  titleSecond,
  description,
  data,
}) {
  // Function to determine the link path based on service title
  const getServicePath = (title) => {
    if (!title) return "/services";
    
    const titleLower = title.toLowerCase();
    
    if (titleLower.includes("web application")) return "/software-development";
    if (titleLower.includes("custom software")) return "/software-development";
    if (titleLower.includes("enterprise")) return "/digital-transformation";
    if (titleLower.includes("cloud")) return "/cloud-computing";
    if (titleLower.includes("cybersecurity")) return "/software-development";
    if (titleLower.includes("data analytics")) return "/artificial-intelligence";
    
    return "/services";
  };

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-[#FCFEFF] to-[#F5F5F5]  relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(249,115,22,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-1 bg-orange-500 rounded-full" />
              <h3 className="text-orange-500 font-medium uppercase tracking-wider">
                {caption}
              </h3>
              <div className="w-12 h-1 bg-orange-500 rounded-full" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            {titleFirst} <span className="text-orange-500">{titleSecond}</span>
          </h2>
          <p className="text-gray-900 max-w-2xl mx-auto text-gray-900">{description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((service, index) => (
            <Link 
              href={getServicePath(service.title)} 
              key={index}
              className="block"
            >
              <motion.div
                className="bg-[#0b8494] backdrop-blur-sm rounded-lg p-6 border border-blue-600 hover:border-orange-500/30 transition-all h-full cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 30px -15px rgba(249, 115, 22, 0.2)",
                }}
              >
                <motion.div
                  className="w-16 h-16 rounded bg-white flex items-center justify-center mb-4 text-orange-500"
                  whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-white text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-white mb-4">{service.description}</p>
                <ul className="space-y-2 mb-4 ">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-white/60"
                    >
                      <div className="w-1.5 h-1.5 text-white rounded-full mr-2"></div>
                      <span className="text-white">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-white hover:text-white">
                  Learn more →
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
