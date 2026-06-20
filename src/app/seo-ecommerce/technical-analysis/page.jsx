"use client";

import React from "react";

export default function TechnicalAnalysisPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#e8f2f3] py-16 px-4 sm:px-6 md:px-12 lg:px-24 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4A300] mb-6 border-l-8 border-[#F4A300] pl-4">
          Technical Website Analysis
        </h1>
        <p className="text-base sm:text-lg text-gray-700 mb-10">
          Our technical SEO analysis service ensures your website is fully optimized for search engines and offers a seamless user experience. We identify and resolve technical issues that may be preventing your site from ranking higher.
        </p>

        {/* What We Analyze */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
            What We Analyze
          </h2>
          <ul className="list-disc pl-5 sm:pl-6 text-sm sm:text-base text-gray-700 space-y-2">
            <li>Website speed and performance optimization</li>
            <li>Mobile-friendliness and responsive design checks</li>
            <li>Image optimization and lazy loading implementation</li>
            <li>Meta tags, title tags, and header hierarchy</li>
            <li>XML sitemaps and robots.txt configuration</li>
            <li>Detection of broken links and crawl errors</li>
            <li>Core Web Vitals and user experience metrics analysis</li>
          </ul>
        </div>

        {/* Dual Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
              Why Technical SEO Matters
            </h3>
            <p className="text-sm sm:text-base text-gray-700">
              A technically sound website allows search engines to efficiently crawl and index your pages, leading to improved rankings and organic traffic. Addressing technical issues is critical for achieving long-term SEO success.
            </p>
          </div>
          <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
              Our Process
            </h3>
            <ol className="list-decimal pl-5 sm:pl-6 text-sm sm:text-base text-gray-700 space-y-1">
              <li>Perform a comprehensive website audit using advanced tools</li>
              <li>Identify technical issues and untapped opportunities</li>
              <li>Provide actionable recommendations and support for implementation</li>
              <li>Conduct follow-up analysis to ensure sustained improvements</li>
            </ol>
          </div>
        </div>

        {/* Call-to-Action Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[#00A5B9] mb-4">
            Optimize Your Website Today
          </h2>
          <p className="text-sm sm:text-base text-gray-700 mb-6 max-w-3xl mx-auto">
            Let us help you unlock your website&apos;s full potential. Reach out now for a free technical SEO consultation and discover how to fix issues, improve performance, and boost your rankings.
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#F4A300] to-[#FF4E50] text-white font-bold py-3 px-8 sm:px-10 rounded-full shadow-md hover:scale-105 transition-all duration-300"
          >
            📞 Book a Free 30-Minute Call
          </a>
        </div>
      </div>
    </div>
  );
}
