import { blogs } from "@/data/blog";
import Image from "next/image";
import Link from "next/link";


const getAbsoluteImageUrl = (imagePath) =>
  imagePath.startsWith("http")
    ? imagePath
    : `https://www.radomsdigital.com${imagePath}`;

// ✅ Metadata Generator
export async function generateMetadata({ params }) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    return {
      title: "Blog Not Found | Radoms Digital",
      description: "Sorry, this blog post could not be found.",
      robots: "noindex",
    };
  }

  const canonicalUrl = `https://www.radomsdigital.com/blog/${blog.slug}`;
  const imageUrl = getAbsoluteImageUrl(blog.image);

  return {
    title: `${blog.title} | Radoms Digital Blog`,
    description: blog.summary,
    keywords: blog.tags.join(", "),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: "index, follow",
    openGraph: {
      title: `${blog.title} | Radoms Digital Blog`,
      description: blog.summary,
      url: canonicalUrl,
      type: "article",
      siteName: "Radoms Digital",
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      article: {
        publishedTime: blog.date,
        modifiedTime: blog.date,
        authors: ["https://www.radomsdigital.com/about"],
        tags: blog.tags,
      },
    },
    twitter: {
      card: "summary_large_image",
      site: "@RadomsDigital",
      creator: "@RadomsDigital",
      title: `${blog.title} | Radoms Digital Blog`,
      description: blog.summary,
      images: [imageUrl],
    },
  };
}

// ✅ JSON-LD Generator
function getJsonLd(blog) {
  const author = blog.author && blog.author.trim() ? blog.author : "Radoms Digital Pvt Ltd";
  const canonicalUrl = `https://www.radomsdigital.com/blog/${blog.slug}`;
  const imageUrl = getAbsoluteImageUrl(blog.image);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.summary,
    image: imageUrl,
    author: {
      "@type": author === "Radoms Digital Pvt Ltd" ? "Organization" : "Person",
      name: author,
      ...(author === "Radoms Digital Pvt Ltd" && {
        url: "https://www.radomsdigital.com",
      }),
    },
    datePublished: blog.date,
    dateModified: blog.date,
    articleBody: blog.content.replace(/<[^>]*>?/gm, ""), // Strip HTML
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Radoms Digital Pvt Ltd",
      logo: {
        "@type": "ImageObject",
        url: "https://www.radomsdigital.com/images/logo-big.png",
        width: 600,
        height: 60,
      },
    },
    keywords: blog.tags.join(", "),
  };
}

// ✅ Page Component
export default function BlogDetailPage({ params }) {
  const blog = blogs.find((b) => b.slug === params.slug);
  
  const author = blog && blog.author && blog.author.trim() ? blog.author : "Radoms Digital Pvt Ltd";

  if (!blog) {
    return (
     <main className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-14 px-0">
  <div className="w-full max-w-screen-xl mx-auto relative px-4 sm:px-6 lg:px-8">
    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
      {blog.title}
    </h1>

    <Image
      src={blog.image}
      alt={blog.title}
      width={1200}
      height={600}
      className="rounded-xl w-full object-cover mb-10"
    />

    <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
      {blog.content}
    </div>
  </div>
</main>

    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] py-14 px-4 sm:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto relative">
        {/* Back Button */}
        <div className="fixed top-6 left-4 z-30 sm:static sm:mb-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-white/70 hover:bg-white/90 text-[#203a43] font-semibold py-2 px-5 rounded-full shadow-lg border border-gray-200 transition duration-300 backdrop-blur-md"
            aria-label="Back to Blog"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
              <path stroke="#203a43" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </div>

        {/* Blog Card */}
        <article className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col">
          {/* Banner Image */}
          <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px]">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              loading="eager"
            />
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black/60 to-transparent z-10" />
          </div>

          {/* Info Bar */}
          <div className="flex flex-wrap items-center gap-4 px-6 sm:px-10 py-4 bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364]">
            <span className="text-white/90 text-sm font-medium flex items-center gap-1">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 20l9-5-9-5-9 5 9 5z" />
                <path stroke="#FFD700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 12V4m0 0L7 7m5-3l5 3" />
              </svg>
              {author}
            </span>
            <span className="text-yellow-400 text-xs font-semibold">•</span>
            <span className="text-white/80 text-sm">
              {new Date(blog.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="text-yellow-400 text-xs font-semibold">•</span>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gradient-to-r from-[#00A5B9] to-[#F4A300] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold px-6 sm:px-10 pt-10 pb-4 text-gray-900 leading-tight tracking-wide">
            {blog.title}
          </h1>

          {/* Divider */}
          <div className="px-6 sm:px-10">
            <hr className="my-4 border-t-2 border-gray-200" />
          </div>

          {/* Content */}
          <div className="pb-12">
            <article
              className="prose prose-lg sm:prose-xl max-w-none text-gray-800 px-6 sm:px-10
              prose-headings:text-[#203a43]
              prose-a:text-[#00A5B9] prose-a:underline hover:prose-a:text-[#F4A300]
              prose-blockquote:border-l-4 prose-blockquote:border-[#00A5B9] prose-blockquote:bg-[#f0fdfc]
              prose-blockquote:pl-5 prose-blockquote:italic prose-blockquote:text-[#0f172a]"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
        </article>
      </div>

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getJsonLd(blog)) }} />
    </main>
  );
}
