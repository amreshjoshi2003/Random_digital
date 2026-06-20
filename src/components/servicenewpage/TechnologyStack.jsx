"use client";

import Image from "next/image";

const technologies = [
  { name: "Swift", label: "iOS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg" },
  { name: "Kotlin", label: "Android", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg" },
  { name: "Java", label: "Android", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "React Native", label: "Cross-Platform", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Flutter", label: "Cross-Platform", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
  { name: "React", label: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TypeScript", label: "Web", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Node.js", label: "Backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Python", label: "Backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "AWS", label: "Cloud", img: "/tech-icons/AWS.jpg" },
  { name: "Firebase", label: "Backend", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
  { name: "MongoDB", label: "Database", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
];

export default function TechnologyStack() {
  return (
    <section
      className="py-16 md:py-20 bg-gradient-to-br from-[#f9fafb] to-[#eef2f7]"
      aria-labelledby="tech-stack-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Label */}
        <h3
          id="tech-stack-heading"
          className="text-indigo-500 text-xs md:text-sm font-semibold mb-4 flex items-center justify-center gap-2 tracking-wider uppercase"
        >
          <span className="inline-block bg-indigo-100 text-indigo-500 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold">
            ⚙️
          </span>
          Our Technology Stack
        </h3>

        {/* Main Heading */}
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-gray-800 leading-tight">
          Powering Projects with Modern{" "}
          <span className="text-indigo-500">Technologies</span>
        </h2>

        {/* Supporting Text */}
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          We leverage the latest technologies to build secure, scalable, and
          high-performance mobile apps, web platforms, and backend systems.
        </p>

        {/* Grid of Tech Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5 md:gap-8">
          {technologies.map((tech, idx) => (
            <article
              key={idx}
              className="bg-white p-4 md:p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex flex-col items-center border border-gray-200"
              aria-label={`${tech.name} - ${tech.label} technology`}
            >
              <div className="bg-gradient-to-br from-white to-gray-100 p-3 md:p-4 rounded-full shadow mb-3 md:mb-4 w-16 h-16 flex items-center justify-center">
                <Image
                  src={tech.img}
                  alt={`${tech.name} logo - ${tech.label} development`}
                  width={40}
                  height={40}
                  className="object-contain"
                  loading="lazy"
                />
              </div>
              <p className="font-semibold text-sm md:text-lg text-gray-800">{tech.name}</p>
              <span className="text-xs md:text-sm text-gray-500 mt-1">
                {tech.label}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
