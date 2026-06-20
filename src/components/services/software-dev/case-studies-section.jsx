"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { projects } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";

export default function CaseStudiesSection() {
  return (
    <section id="work" className="py-20 bg-[#0f172a] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(128,0,255,0.08),transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <span className="w-12 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500"></span>
            <h3 className="uppercase text-pink-400 font-semibold tracking-wider">Case Studies</h3>
            <span className="w-12 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Success Stories</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Explore how we’ve helped brands solve complex challenges with elegant digital solutions.
          </p>
        </motion.div>

        <div className="space-y-32">
          {projects.slice(0, 2).map((project, index) => (
            <ProjectItem key={project.id} project={project} reverse={index % 2 !== 0} />
          ))}
        </div>

        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/portfolio">
            <button className="relative inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-md text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl">
              <span className="z-10">View All Case Studies</span>
              <svg
                className="transition-transform duration-300 group-hover:translate-x-1"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectItem({ project, reverse }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 transition-all duration-1000 ease-out ${
        inView ? "opacity-100 translate-x-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="lg:w-1/2 relative group overflow-hidden rounded-xl shadow-xl">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          width={800}
          height={600}
          className="rounded-xl w-full h-auto transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      <div className="lg:w-1/2">
        <motion.h3
          className="text-3xl md:text-4xl font-bold mb-4"
          initial={{ opacity: 0, x: reverse ? 40 : -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
            {project.title.split(" ")[0]}
          </span>{" "}
          {project.title.split(" ").slice(1).join(" ")}
        </motion.h3>

        <motion.p
          className="text-gray-300 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {project.description}
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-2 mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          {project.technologies.map((tech, i) => (
            <span
              key={i}
              className="bg-purple-600/10 text-purple-300 px-3 py-1 rounded-full text-sm tracking-wide"
            >
              {tech}
            </span>
          ))}
        </motion.div>

        <Link href={`/portfolio/${project.slug}`}>
          <button className="relative inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg shadow-md text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <span className="z-10">Full Case Study</span>
            <svg
              className="transition-transform duration-300 group-hover:translate-x-1"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </button>
        </Link>
      </div>
    </div>
  );
}
