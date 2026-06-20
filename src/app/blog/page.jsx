import React from "react";
import Link from "next/link";
import Image from "next/image";
import { blogs } from "@/data/blog";

export const dynamic = 'force-static';

export const metadata = {
  title: "Blog | Radoms Digital - Insights on Software, AI, and Digital Transformation",
  description:
    "Read the latest professional blogs from Radoms Digital on software development, AI, IT consulting, digital transformation, and SEO best practices.",
  keywords:
    "blog, software development, AI, digital transformation, IT consulting, SEO, Radoms Digital",
  openGraph: {
    title: "Blog | Radoms Digital",
    description:
      "Professional insights and articles on software, AI, IT consulting, and digital transformation.",
    url: "https://www.radomsdigital.com/blog",
    images: [
      {
        url: "https://www.radomsdigital.com/radoms-logo.webp",
        width: 600,
        height: 315,
        alt: "Radoms Digital Logo",
      },
    ],
    type: "website",
    siteName: "Radoms Digital",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital Blog",
    description:
      "Explore insights on software, AI, digital transformation, and more.",
    images: ["https://www.radomsdigital.com/radoms-logo.webp"],
    site: "@RadomsDigital",
    creator: "@RadomsDigital",
  },
};

// ✅ JSON-LD Schema for Blog Listing
const getJsonLd = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Radoms Digital Blog",
    url: "https://www.radomsdigital.com/blog",
    description:
      "Read blogs on software development, AI, digital transformation, and IT consulting from Radoms Digital.",
    blogPost: blogs.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      image: post.image.startsWith("http")
        ? post.image
        : `https://www.radomsdigital.com${post.image}`,
      url: `https://www.radomsdigital.com/blog/${post.slug}`,
      datePublished: post.date,
      author: {
        "@type": post.author && post.author !== "Radoms Digital Pvt Ltd" ? "Person" : "Organization",
        name: post.author || "Radoms Digital Pvt Ltd",
      },
    })),
  };
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 drop-shadow-lg">
            Radoms Digital Blog
          </h1>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Insights, strategies, and best practices for software services,
            digital transformation, AI, and IT consulting to help your business
            grow and stay ahead.
          </p>
        </header>

        {/* ✅ Blog Card Grid */}
        <section className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" aria-label="Blog List">
          {blogs.map((blog) => (
            <article
              key={blog.slug}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-200"
              itemScope
              itemType="https://schema.org/BlogPosting"
            >
              <div className="relative w-full h-56">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h2
                  className="text-2xl font-bold mb-2 text-gray-900 line-clamp-2"
                  itemProp="headline"
                >
                  {blog.title}
                </h2>
                <meta itemProp="datePublished" content={blog.date} />
                <div className="flex flex-wrap gap-2 mb-2">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 line-clamp-3" itemProp="description">
                  {blog.summary}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm text-gray-500" itemProp="dateModified">
                    {new Date(blog.date).toLocaleDateString()}
                  </span>
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-block bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white font-bold py-2 px-5 rounded-full shadow hover:from-[#2c5364] hover:to-[#0f2027] transition-all duration-300 text-sm"
                    aria-label={`Read more about ${blog.title}`}
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>

      {/* ✅ Inject JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd()) }}
      />
    </main>
  );
}
