import React from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Keyword Research Services | Radoms Digital",
  description:
    "Drive more traffic and sales with Radoms Digital’s advanced keyword research services. Identify profitable keywords that fuel your SEO strategy.",
  keywords:
    "Keyword Research Services, SEO Keyword Research, SEO Strategy, E-commerce Keywords, Competitor Keyword Analysis, Long-Tail Keywords, Radoms Digital",
  openGraph: {
    title: "Keyword Research Services | Radoms Digital",
    description:
      "Unlock growth with strategic keyword research. Radoms Digital helps you rank for the right terms and attract targeted traffic.",
    url: "https://www.radomsdigital.com/seo-ecommerce/keyword-research",
    images: [
      {
        url: "/keyword-research-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Keyword Research Cover",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keyword Research Services | Radoms Digital",
    description:
      "Discover high-ROI keywords for SEO and PPC campaigns. Get expert keyword research services from Radoms Digital.",
    images: ["/keyword-research-cover.jpg"],
    site: "@radomsdigital",
    creator: "@radomsdigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/seo-ecommerce/keyword-research",
  },
};

export default function KeywordResearchPage() {
  return (
    <>
      {/* JSON-LD Schema remains here for structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Keyword Research Services",
            description:
              "Radoms Digital offers advanced keyword research services for eCommerce, SaaS, and local businesses—covering keyword discovery, competitor gap analysis, and content strategy mapping.",
            url: "https://radomsdigital.com/seo-ecommerce/keyword-research",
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
            serviceType: "Keyword Research",
          }),
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-white to-[#f5f9fa] py-16 px-4 sm:px-6 md:px-10 lg:px-24 text-gray-800">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00A5B9] mb-6 border-l-8 pl-4 border-[#F4A300] leading-tight">
            Keyword Research Services
          </h1>

          <p className="text-base sm:text-lg text-gray-700 mb-8">
            Maximize your search engine performance with Radoms Digital’s expert keyword research services. We help you discover profitable keywords, improve your SEO content strategy, and drive more qualified traffic to your website.
          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
              What We Offer
            </h2>
            <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm sm:text-base text-gray-700">
              <li>Custom keyword discovery aligned with your goals</li>
              <li>Search volume, competition, and keyword difficulty analysis</li>
              <li>Long-tail keyword identification for specific targeting</li>
              <li>Keyword clustering & content strategy mapping</li>
              <li>Competitor keyword gap & search intent analysis</li>
              <li>Data-driven SEO and PPC content strategies</li>
              <li>Multilingual or regional keyword targeting (if needed)</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <div className="bg-[#eafcff] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#00A5B9] mb-2">
                Why Keyword Research Matters
              </h3>
              <p className="text-sm sm:text-base text-gray-700">
                Strategic keyword research is the foundation of SEO success. It helps you understand customer behavior, optimize content, and capture high-intent traffic that leads to conversions.
              </p>
            </div>

            <div className="bg-[#eafcff] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#00A5B9] mb-2">
                Our Keyword Research Process
              </h3>
              <ol className="list-decimal pl-5 sm:pl-6 text-sm sm:text-base text-gray-700 space-y-1">
                <li>Business goal alignment & niche discovery</li>
                <li>Keyword research using SEMrush, Ahrefs, and Google tools</li>
                <li>Competitor analysis and SERP review</li>
                <li>Keyword mapping by funnel stage (TOFU, MOFU, BOFU)</li>
                <li>Final report with actionable content plans</li>
                <li>Optional tracking & continuous keyword updates</li>
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 mb-12">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
              Who Is This For?
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base list-disc pl-5 sm:pl-6 text-gray-700">
              <li>Startups building SEO from scratch</li>
              <li>E-commerce brands seeking new product keyword opportunities</li>
              <li>Content creators & bloggers improving engagement</li>
              <li>Marketing agencies managing SEO clients</li>
              <li>SaaS companies increasing inbound traffic</li>
              <li>Local businesses targeting regional search results</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#F4A300] mb-4">
              Ready to Grow Your Traffic?
            </h2>
            <p className="text-sm sm:text-base text-gray-700 mb-6">
              Contact Radoms Digital today for a free keyword research consultation and discover the search terms that will fuel your growth.
            </p>

            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#EF3B36] to-[#FDCB1E] text-white font-bold py-3 px-6 sm:px-8 rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              📞 Book a Free 30-Minute Call
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
