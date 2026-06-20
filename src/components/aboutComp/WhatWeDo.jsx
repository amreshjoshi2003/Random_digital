"use client";

import { WeDo } from "@/data/aboutUs";
import Image from "next/image";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { useTheme } from "next-themes";
import { useState } from "react";
import { useRouter } from "next/navigation";

const Card = ({ image, title, description }) => {
  const { theme } = useTheme();
  const router = useRouter();
  const [showFullInfo, setShowFullInfo] = useState(false);

  // Function to get the route based on the card title
  const getRoute = (title) => {
    const routes = {
      "Software Development": "/software-development",
      "Mobile App Development": "/mobile-application-development",
      "IT Consulting": "/digital-transformation",
      "Cloud Solutions": "/services",
      "Cybersecurity": "/digital-transformation",
      "Managed IT Services": "/services",
    };
    
    return routes[title] || "/services";
  };

  const handleLearnMore = (e) => {
    e.stopPropagation();
    router.push(getRoute(title));
  };

  const toggleInfo = () => {
    setShowFullInfo(!showFullInfo);
  };

  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onClick={toggleInfo}
      className="cursor-pointer"
    >
      <Tilt
        glareEnable={true}
        glareMaxOpacity={0.2}
        glareColor="#ffffff"
        glarePosition="all"
        tiltMaxAngleX={10}
        tiltMaxAngleY={10}
        className="transition-transform duration-500"
      >
        <div
          className={`w-full max-w-sm p-5 rounded-3xl shadow-xl transform transition duration-500 hover:scale-[1.03] border 
          ${
            theme === "dark"
              ? "bg-[#0d1b2a] text-white border-gray-700 hover:shadow-[0_8px_30px_rgb(0,180,216,0.25)]"
              : "bg-white text-gray-800 border-gray-200 hover:shadow-[0_8px_30px_rgb(13,110,253,0.15)]"
          }`}
        >
          <div className="relative w-full h-[200px] overflow-hidden rounded-2xl mb-4">
            <Image
              src={image}
              alt={title}
              loading="lazy"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
          <h3 className="font-bold text-xl sm:text-2xl mb-2">{title}</h3>
          <div className={`transition-all duration-300 ${showFullInfo ? 'max-h-[500px]' : 'max-h-[80px] overflow-hidden'}`}>
            <p className="text-sm text-justify sm:text-left">
              {description}
            </p>
            
            {showFullInfo && (
              <div className="mt-4">
                <h4 className="font-semibold text-md mb-2">Our Approach</h4>
                <p className="text-sm mb-3">
                  We combine industry best practices with innovative methodologies to deliver outstanding results that exceed expectations.
                </p>
                <button
                  onClick={handleLearnMore}
                  className={`mt-2 px-4 py-2 rounded-full text-white font-medium transition-colors ${
                    theme === "dark" ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  Learn More
                </button>
              </div>
            )}
          </div>
          
          {!showFullInfo && (
            <div className="flex justify-end mt-2">
              <span className="text-blue-500 text-sm font-medium">Click for details</span>
            </div>
          )}
        </div>
      </Tilt>
    </motion.div>
  );
};

const WhatWeDo = () => {
  return (
    <div className="py-12 px-4 sm:px-8 bg-gradient-to-b from-gray-50 to-white dark:from-[#071e26] dark:to-[#0c2d39] transition-colors duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch">
        {WeDo.map((we, index) => (
          <Card
            key={index}
            image={we.image}
            title={we.title}
            description={we.description}
          />
        ))}
      </div>
    </div>
  );
};

export default WhatWeDo;
