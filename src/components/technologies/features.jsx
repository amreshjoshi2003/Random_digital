"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BlockchainFeatures({
  titleFirst,
  titleSecond,
  description,
  data,
}) {
  const pathname = usePathname();

  const getFeatureUrl = (title) => {
    const featureMap = {
      "Smart Contract Development": "/blockchain",
      "Decentralized Applications": "/blockchain",
      "Security & Auditing": "/blockchain",
      "NFT Minting": "/nft-development",
      "Marketplace Integration": "/nft-development",
      "Wallet Integration": "/nft-development",
      "Smart Contracts": "/blockchain",
      "Immersive Experiences": "/ar-and-vr",
      "3D Visualization": "/ar-and-vr",
      "Spatial Computing": "/ar-and-vr",
      "Virtual Worlds": "/metaverse-development",
      "AI Model Development": "/artificial-intelligence",
      "Natural Language Processing": "/artificial-intelligence",
      "Computer Vision": "/artificial-intelligence",
      "Data Analytics": "/artificial-intelligence",
      "Machine Learning": "/artificial-intelligence",
      "Distributed Ledger": "/blockchain",
      "Cloud Infrastructure": "/cloud-computing",
      "Cloud Migration": "/cloud-computing",
      "Data Storage": "/cloud-computing",
      "Serverless Computing": "/cloud-computing",
      "IoT Platform": "/internet-of-things",
      "Sensor Integration": "/internet-of-things",
      "Data Analytics": "/internet-of-things",
      "Edge Computing": "/internet-of-things",
    };

    return featureMap[title] || pathname;
  };

  return (
    <section className="pt-[5vh] pb-[5vh] md:pt-20 md:pb-20 bg-gradient-to-b from-[#0F172A] to-[#1E293B] relative">
      {/* Decorative glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(168,85,247,0.2),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-1 bg-purple-500 rounded-full" />
              <h3 className="text-purple-400 font-semibold uppercase tracking-wider text-sm">
                Features
              </h3>
              <div className="w-12 h-1 bg-purple-500 rounded-full" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-white">
            {titleFirst}{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 text-transparent bg-clip-text">
              {titleSecond}
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {data.map((feature, index) => {
            const featureUrl = getFeatureUrl(feature.title);

            return (
              <Link href={featureUrl} key={index}>
                <motion.div
                  className="bg-white/5 backdrop-blur-xl rounded-xl p-5 md:p-6 border border-white/10 hover:border-purple-400 transition-all duration-300 shadow-md hover:shadow-purple-700/20 cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 15px 30px -10px rgba(139, 92, 246, 0.3)",
                  }}
                >
                  <motion.div
                    className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white/10 shadow-inner flex items-center justify-center mb-4 md:mb-5 text-purple-400 text-2xl"
                    whileHover={{ rotate: [0, -5, 5, -5, 0] }}
                    transition={{ duration: 0.6 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-1 md:mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
