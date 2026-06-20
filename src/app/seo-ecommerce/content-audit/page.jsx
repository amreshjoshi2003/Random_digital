import React from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Content Audit Services | Radoms Digital",
  description:
    "Improve your website’s SEO and engagement with Radoms Digital’s Content Audit Services. Identify content gaps, fix thin content, and boost conversions.",
  keywords:
    "Content Audit Services, SEO Content Audit, Website Content Review, Content Gap Analysis, On-Page SEO, Blog Optimization, Radoms Digital",
  openGraph: {
    title: "Content Audit Services | Radoms Digital",
    description:
      "Radoms Digital provides expert content audit services to optimize your website, boost SEO, and drive better engagement.",
    url: "https://www.radomsdigital.com/seo-ecommerce/content-audit",
    images: [
      {
        url: "/content-audit-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Content Audit Cover",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Audit Services | Radoms Digital",
    description:
      "Discover content gaps, remove duplicate content, and grow traffic with our professional SEO content audit services.",
    images: ["/content-audit-cover.jpg"],
    site: "@radomsdigital",
    creator: "@radomsdigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/seo-ecommerce/content-audit",
  },
};

export default function ContentAuditPage() {
  return (
    <>
      {/* JSON-LD Schema remains here for structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Content Audit Services",
            description:
              "Radoms Digital provides professional content audit services including website content analysis, SEO performance review, and actionable improvement plans.",
            url: "https://radomsdigital.com/seo-ecommerce/content-audit",
            provider: {
              "@type": "Organization",
              name: "Radoms Digital",
              url: "https://radomsdigital.com",
              logo: "https://radomsdigital.com/logo.png",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-XXXXXXXXXX",
                contactType: "Sales",
                email: "info@radomsdigital.com",
              },
            },
            areaServed: "Global",
            serviceType: "Content Audit",
          }),
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-white to-[#f5f5f5] py-16 px-4 sm:px-6 md:px-10 lg:px-24 text-gray-800">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F4A300] mb-6 border-l-8 border-[#F4A300] pl-4 leading-tight">
            Content Audit Services
          </h1>

          <p className="text-base sm:text-lg text-gray-700 mb-8">
           Maximize your website&apos;s performance with Radoms Digital&apos;s content audit services. We analyze your existing content, identify SEO gaps, and deliver a strategic plan to improve search rankings, user engagement, and conversions.

          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
              What Our Content Audit Covers
            </h2>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-gray-700">
              <li>Full review of website pages and blog posts</li>
              <li>Identification of duplicate, thin, or outdated content</li>
              <li>SEO performance check & keyword gap analysis</li>
              <li>Recommendations for new content opportunities</li>
              <li>On-page SEO enhancements (meta tags, headings, etc.)</li>
              <li>Blog strategy optimization & content calendar support</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Why Content Audits Matter
              </h3>
              <p className="text-sm sm:text-base text-gray-700">
                A professional content audit helps you identify what&apos;s working, what&apos;s outdated, and where opportunities exist. Keep your content relevant, authoritative, and optimized for both search engines and human readers.
              </p>
            </div>

            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Our Audit Process
              </h3>
              <ol className="list-decimal pl-5 sm:pl-6 text-sm sm:text-base text-gray-700 space-y-1">
                <li>Comprehensive review of existing content assets</li>
                <li>SEO & keyword alignment analysis</li>
                <li>Detailed action plan for updates and new content</li>
                <li>Optional support for content rewriting & creation</li>
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#00A5B9] mb-4">
              Let&apos;s Optimize Your Content Strategy
            </h2>
            <p className="text-sm sm:text-base text-gray-700 mb-6 max-w-2xl mx-auto">
              Contact Radoms Digital for a professional content audit and discover how to improve your website’s rankings, engagement, and conversions.
            </p>
            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#F4A300] to-[#FF4E50] text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition duration-300"
            >
              📞 Book a Free 30-Minute Call
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
