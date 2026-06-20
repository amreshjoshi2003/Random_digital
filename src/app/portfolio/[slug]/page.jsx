// File: app/portfolio/[slug]/page.jsx

import { getAllProjectSlugs, getProjectBySlug } from "@/data/portfolio";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project could not be found",
    };
  }

  return {
    title: project.title,
    description: project.description,
    keywords: project.technologies,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        {
          url: typeof project.image === "string" && project.image,
          width: 800,
          height: 600,
          alt: project.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: typeof project.image === "string" && [project.image],
      creator: "@radomsdigital",
      site: "@radomsdigital",
    },
  };
}

export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);

  if (!project) notFound();

  return (
    <div className="container mx-auto py-12 px-4 md:px-6 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white">
      <div className="mb-8">
        <Link
          href="/portfolio"
          className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mr-2 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Projects
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-4 text-cyan-300">
              {project.title}
            </h1>
            <p className="text-lg text-gray-300 mb-6">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-700 text-cyan-200 text-sm font-medium rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-lg ring-1 ring-cyan-700 shadow-xl">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-cyan-300">Project Overview</h2>
            <p className="text-gray-300">{project.longDescription}</p>
          </div>

          {project.challenge && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-300">The Challenge</h2>
              <p className="text-gray-300">{project.challenge}</p>
            </div>
          )}

          {project.solution && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-300">The Solution</h2>
              <p className="text-gray-300">{project.solution}</p>
            </div>
          )}

          {project.results && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-300">Results</h2>
              <p className="text-gray-300">{project.results}</p>
            </div>
          )}

          {project.features && project.features.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-cyan-300">Key Features</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-300">
                {project.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {project.website && (
            <div className="bg-gray-800 rounded-lg border border-cyan-700 p-6 shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-cyan-200">Project Links</h3>
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 border border-cyan-500 text-cyan-200 hover:bg-cyan-700/10 rounded-md transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
                Visit Website
              </a>
            </div>
          )}

          <div className="bg-gray-800 rounded-lg border border-cyan-700 p-6 shadow-md">
            <h3 className="text-lg font-semibold mb-4 text-cyan-200">Project Details</h3>
            <div className="space-y-4 text-gray-300">
              {project.timeline && (
                <div>
                  <h4 className="text-sm font-medium text-gray-400">Timeline</h4>
                  <p>{project.timeline}</p>
                </div>
              )}
              {project.role && (
                <div>
                  <h4 className="text-sm font-medium text-gray-400">Role</h4>
                  <p>{project.role}</p>
                </div>
              )}
            </div>
          </div>

          {project.clientFeedback && (
            <div className="bg-gray-800 rounded-lg border border-cyan-700 p-6 shadow-md">
              <h3 className="text-lg font-semibold mb-4 text-cyan-200">Client Feedback</h3>
              <blockquote className="border-l-4 border-cyan-500 pl-4 italic text-gray-400">
                {project.clientFeedback}
              </blockquote>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
