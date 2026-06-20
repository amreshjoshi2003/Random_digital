"use client";

import React from "react";

export default function LinkBuildingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#e8f2f3] py-16 px-4 sm:px-6 md:px-12 lg:px-24 text-gray-800">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4A300] mb-6 border-l-8 border-[#F4A300] pl-4">
          Link Building Services
        </h1>
        <p className="text-base sm:text-lg text-gray-700 mb-10">
          Boost your website&apos;s authority and rankings with our ethical, white-hat
          link building services. We help you earn high-quality backlinks through
          proven strategies and genuine outreach, driving sustainable SEO growth.
        </p>

        {/* What We Offer */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
            What We Offer
          </h2>
          <ul className="list-disc pl-5 sm:pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
            <li>Manual outreach to relevant, high-authority websites</li>
            <li>Influencer and partnership link acquisition</li>
            <li>Guest posting and content-driven link building</li>
            <li>Competitor backlink analysis and gap identification</li>
            <li>Natural, white-hat link strategies only</li>
            <li>Transparent reporting on all acquired links</li>
            <li>Scalable strategy based on your industry niche</li>
          </ul>
        </div>

        {/* Dual Columns Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Why Link Building */}
          <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
              Why Link Building Matters
            </h3>
            <p className="text-gray-700 text-sm sm:text-base">
              High-quality backlinks are one of the most important ranking factors
              for search engines. Effective link building increases your site&apos;s
              authority, drives referral traffic, and helps you outrank competitors.
            </p>
          </div>

          {/* Our Process */}
          <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
            <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
              Our Process
            </h3>
            <ol className="list-decimal pl-5 sm:pl-6 text-gray-700 space-y-1 text-sm sm:text-base">
              <li>Research and identify relevant link opportunities</li>
              <li>Personalized outreach and relationship building</li>
              <li>Content creation and guest posting (if needed)</li>
              <li>Ongoing monitoring and transparent reporting</li>
              <li>Monthly progress review and refinements</li>
            </ol>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[#00A5B9] mb-4">
            Grow Your Authority with Quality Links
          </h2>
          <p className="text-gray-700 mb-6 text-sm sm:text-base max-w-3xl mx-auto">
            Ready to boost your rankings? Contact us for a custom link building
            strategy and start earning high-quality backlinks today!
          </p>
          <a
            href="/contact"
            className="inline-block bg-gradient-to-r from-[#F4A300] to-[#FF4E50] text-white font-bold py-3 px-8 rounded-full shadow hover:scale-105 transition-all duration-300"
          >
            📞 Book a Free 30-Minute Call
          </a>
        </div>
      </div>
    </div>
  );
}
