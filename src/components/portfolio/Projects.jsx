"use client";

import { projects } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "react-intersection-observer";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-[#0b0b0b] transition-colors duration-500">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 text-gray-900 dark:text-white">
          <span className="text-orange-500">Our</span> Projects
        </h2>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <ProjectItem key={project.id} project={project} reverse={index % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectItem({ project, reverse }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`flex flex-col ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      } items-center gap-10 transform transition-all duration-1000 ease-out ${
        inView ? "opacity-100 translate-x-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Project Image */}
      <div className="lg:w-1/2">
        <div className="relative overflow-hidden rounded-xl shadow-2xl group">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            width={800}
            height={600}
            className="w-full h-auto rounded-xl transition-transform duration-700 transform group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
        </div>
      </div>

      {/* Project Content */}
      <div className="lg:w-1/2">
        <h3 className="text-3xl md:text-4xl font-extrabold mb-4 text-gray-900 dark:text-white">
          <span className="text-orange-500">{project.title.split(" ")[0]}</span>{" "}
          {project.title.split(" ").slice(1).join(" ")}
        </h3>

        <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="bg-orange-500/10 text-orange-500 dark:bg-orange-400/10 dark:text-orange-400 px-4 py-1 rounded-full text-sm font-medium shadow-sm backdrop-blur"
            >
              {tech}
            </span>
          ))}
        </div>

        <Link href={`/portfolio/${project.slug}`}>
          <button className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-semibold text-white transition-all rounded-full bg-green-500 hover:bg-green-600 focus:outline-none shadow-lg">
            <span className="absolute inset-0 w-full h-full bg-green-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            <span className="relative flex items-center gap-2 z-10">
              Full Case Study
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 transition-transform duration-300 transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </Link>
      </div>
    </div>
  );
}
