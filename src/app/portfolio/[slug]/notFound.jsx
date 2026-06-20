import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="container mx-auto py-24 px-4 text-center">
      <h1 className="text-4xl font-bold mb-6">Project Not Found</h1>
      <p className="text-xl text-gray-600 mb-8">
        Sorry, we couldn&apos;t find the project you&apos;re looking for.
      </p>
      <Link
        href="/portfolio"
        className="inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
      >
        Back to Projects
      </Link>
    </div>
  );
}
