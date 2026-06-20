"use client";

import React from "react";
import { Layers, Smartphone, Globe, Code2 } from "lucide-react";

export default function Expertise() {
  const technologies = [
    {
      category: "Native Mobile App Development",
      icon: (
        <Smartphone size={28} className="text-white" aria-label="Native Mobile App Development" />
      ),
      gradient: "from-[#00A5B9] to-[#00D26A]",
      items: [
        {
          title: "iOS App Development",
          desc: "We craft high-performance iOS applications using Swift, optimized for Apple devices and superior user experience.",
          tag: "Native iOS",
          tagColor: "bg-blue-500",
          tech: "Swift",
        },
        {
          title: "Android App Development",
          desc: "We build robust, scalable Android apps using Kotlin or Java — designed to deliver seamless performance across devices.",
          tag: "Native Android",
          tagColor: "bg-green-500",
          tech: "Kotlin / Java",
        },
      ],
    },
    {
      category: "Cross-Platform App Solutions",
      icon: (
        <Layers size={28} className="text-white" aria-label="Cross-Platform App Solutions" />
      ),
      gradient: "from-[#00A5B9] to-[#00D26A]",
      items: [
        {
          title: "React Native Development",
          desc: "We develop high-quality hybrid mobile apps for iOS and Android using a single codebase — saving time and cost.",
          tag: "Hybrid Apps",
          tagColor: "bg-cyan-500",
          tech: "React Native",
        },
        {
          title: "Flutter App Development",
          desc: "Deliver expressive, visually rich mobile experiences with Flutter and Dart — engineered for performance and flexibility.",
          tag: "UI Focused",
          tagColor: "bg-blue-700",
          tech: "Flutter / Dart",
        },
      ],
    },
    {
      category: "Web & Progressive Web App (PWA) Development",
      icon: (
        <Globe size={28} className="text-white" aria-label="Web and PWA Development" />
      ),
      gradient: "from-[#00A5B9] to-[#00D26A]",
      items: [
        {
          title: "Progressive Web App (PWA) Development",
          desc: "We create fast, secure, and offline-ready PWAs using modern JavaScript frameworks for seamless cross-device experiences.",
          tag: "Cross-Platform",
          tagColor: "bg-purple-500",
          tech: "React / Vue / Angular",
        },
        {
          title: "Enterprise Web Application Development",
          desc: "We build scalable SaaS platforms, admin dashboards, and data-driven enterprise software to fuel business growth.",
          tag: "Scalable",
          tagColor: "bg-indigo-500",
          tech: "Next.js / Node.js",
        },
      ],
    },
  ];

  return (
    <section
      className="bg-gradient-to-b from-white to-[#F9FAFB] py-12 px-4 md:px-10 lg:px-20"
      id="technology-expertise"
    >
      <div className="max-w-7xl mx-auto text-center">
        <header>
          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 mb-4">
            Technology <span className="text-[#00A5B9]">Expertise</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-3xl mx-auto mb-10">
            Our development expertise spans mobile, web, and cloud platforms. We specialize in
            creating scalable, high-performance digital products using modern technologies for
            startups and enterprises worldwide.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, idx) => (
            <article
              key={idx}
              className="bg-white/80 backdrop-blur-md border border-gray-200 shadow-md rounded-2xl p-6 hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                <div
                  className={`bg-gradient-to-br ${tech.gradient} w-14 h-14 flex items-center justify-center rounded-full shadow-md`}
                  title={tech.category}
                >
                  {tech.icon}
                </div>
              </div>

              <h3 className="text-lg md:text-xl font-semibold text-gray-800 text-center mb-5">
                {tech.category}
              </h3>

              <ul className="space-y-4 text-left">
                {tech.items.map((item, index) => (
                  <li key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm md:text-base font-semibold text-gray-700">
                        {item.title}
                      </h4>
                      <span
                        className={`text-white text-[10px] px-2 py-1 rounded-full ${item.tagColor}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-gray-500 text-xs md:text-sm">{item.desc}</p>
                    <p className="text-[#00A5B9] text-xs mt-1 flex items-center gap-1 font-medium">
                      <Code2 size={12} aria-label="Technology Used" />
                      {item.tech}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
