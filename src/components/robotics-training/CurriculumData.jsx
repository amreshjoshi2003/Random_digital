"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const curriculumData = [
  {
    title: "Robotics Engineering Fundamentals",
    image: "/robotics/20.jpeg",
    content: `
Comprehensive introduction to robotic systems, mechanical architecture,
sensor integration, actuators, and embedded control systems.

Key Areas:
• Kinematics & motion planning
• Microcontrollers & hardware interfacing
• Embedded system fundamentals
• Control systems & feedback loops
• Engineering design principles

Outcome:
Students develop strong technical foundations in building and controlling robotic platforms.
    `,
  },
  {
    title: "Advanced Programming & Automation Systems",
    image: "/robotics/21.jpeg",
    content: `
Focused on computational thinking and automation frameworks.

Key Areas:
• Algorithm design & structured logic
• Python & C++ for robotics
• Real-time automation systems
• Serial communication protocols
• Industrial IoT fundamentals

Outcome:
Students gain proficiency in developing scalable automation solutions.
    `,
  },
  {
    title: "Artificial Intelligence Foundations",
    image: "/robotics/22.jpeg",
    content: `
Deep dive into intelligent systems and machine learning.
    `,
  },
  {
    title: "Applied AI & Robotics Integration",
    image: "/robotics/23.jpeg",
    content: `
Integration of AI models into robotics hardware.
    `,
  },
  {
    title: "Industry Capstone Project",
    image: "/robotics/24.jpeg",
    content: `
Real-world engineering project aligned with industry challenges.
    `,
  },
];

export default function Curriculum() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const [isAuto, setIsAuto] = useState(true);

  // ✅ Auto Scroll
  useEffect(() => {
    if (!isAuto) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === curriculumData.length - 1 ? 0 : prev + 1
      );

      setOpenIndex((prev) =>
        prev === curriculumData.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAuto]);

  // ✅ Accordion Toggle
  const toggleAccordion = (index) => {
    if (openIndex === index) {
      setOpenIndex(null); // close accordion only
    } else {
      setOpenIndex(index);
      setActiveIndex(index); // change image
    }

    setIsAuto(false); // stop auto on click
  };

  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 py-24 md:py-32">
      <div className="w-full px-8 lg:px-16 xl:px-24">

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight">
            Structured Robotics & AI Curriculum Framework
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
            A progressive roadmap transforming foundational technical skills
            into applied engineering expertise and intelligent system development.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT – Accordion */}
          <div className="space-y-5">
            {curriculumData.map((item, index) => (
              <div
                key={index}
                className={`bg-white border rounded-2xl shadow-sm transition-all duration-300 ${
                  openIndex === index
                    ? "border-orange-400 shadow-md"
                    : "border-gray-200"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center px-8 py-6 text-left"
                >
                  <span
                    className={`text-lg md:text-xl font-semibold ${
                      openIndex === index
                        ? "text-orange-600"
                        : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`text-2xl transition-transform duration-300 ${
                      openIndex === index
                        ? "rotate-45 text-orange-600"
                        : "text-gray-400"
                    }`}
                  >
                    +
                  </span>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    openIndex === index
                      ? "max-h-[800px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-8 pb-8 text-gray-600 whitespace-pre-line leading-relaxed border-t border-gray-100">
                    {item.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT – Image (Always Visible) */}
          <div className="relative h-[520px] rounded-3xl overflow-hidden shadow-xl ring-1 ring-gray-200">
            <Image
              key={curriculumData[activeIndex].image}
              src={curriculumData[activeIndex].image}
              alt={curriculumData[activeIndex].title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-opacity duration-700"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
