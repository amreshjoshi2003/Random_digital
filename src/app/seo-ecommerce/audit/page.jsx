import React from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Complete eCommerce SEO Audit | Radoms Digital",
  description:
    "Get a detailed eCommerce SEO audit from Radoms Digital. Identify technical issues, backlink gaps, and competitor strategies to boost rankings & sales.",
  keywords:
    "eCommerce SEO Audit, Technical SEO, SEO Services, Backlink Audit, SEO Competitor Analysis, SEO for Online Store, Radoms Digital",
  openGraph: {
    title: "Complete eCommerce SEO Audit | Radoms Digital",
    description:
      "Discover hidden SEO opportunities for your eCommerce store. Radoms Digital offers a full SEO audit with actionable insights.",
    url: "https://www.radomsdigital.com/seo-ecommerce/audit",
    images: [
      {
        url: "/seo-audit-cover.jpg",
        width: 1200,
        height: 630,
        alt: "SEO Audit Cover",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete eCommerce SEO Audit | Radoms Digital",
    description:
      "Unlock your store’s potential with Radoms Digital’s expert SEO audit services. Improve rankings, traffic, and conversions.",
    images: ["/seo-audit-cover.jpg"],
    site: "@radomsdigital",
    creator: "@radomsdigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/seo-ecommerce/audit",
  },
};

export default function AuditPage() {
  return (
    <>
      {/* JSON-LD Schema remains here for structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Complete eCommerce SEO Audit",
            description:
              "Radoms Digital provides detailed eCommerce SEO audits including technical SEO, backlink analysis, content gap review, and competitor benchmarking.",
            url: "https://radomsdigital.com/seo-ecommerce/audit",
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
            serviceType: "SEO Audit",
          }),
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-white to-[#e8f2f3] py-16 px-4 sm:px-6 md:px-10 lg:px-24 text-gray-800">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 border-l-8 pl-4 border-[#F4A300] text-[#F4A300] leading-tight">
            Complete eCommerce SEO Audit
          </h1>

          <p className="text-base sm:text-lg text-gray-700 mb-8">
            Unlock your store’s growth potential with our comprehensive SEO audit. We identify hidden opportunities, technical errors, and competitor gaps holding back your search rankings. Get a customized action plan to grow traffic and boost conversions.
          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
              What Our Audit Includes
            </h2>
            <ul className="list-disc pl-5 sm:pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
              <li>Complete SEO health check of your online store</li>
              <li>Backlink analysis to uncover link-building gaps</li>
              <li>Keyword research & content gap evaluation</li>
              <li>Competitor analysis for benchmarking growth</li>
              <li>Technical SEO review: site speed, UX, mobile optimization</li>
              <li>Google indexing and crawlability check</li>
              <li>Actionable recommendations for ranking improvements</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Why You Need an SEO Audit
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                An SEO audit helps uncover technical issues, ranking barriers, and marketing blind spots. It’s the first step to outsmart competitors and maximize your ecommerce performance.
              </p>
            </div>

            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Our Audit Process
              </h3>
              <ol className="list-decimal pl-5 sm:pl-6 text-gray-700 space-y-1 text-sm sm:text-base">
                <li>Free initial consultation & goal setting</li>
                <li>Full site, backlink, and competitor analysis</li>
                <li>Delivery of a prioritized SEO report</li>
                <li>Optional follow-up call to discuss findings</li>
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#00A5B9] mb-4">
              Request Your Free SEO Audit
            </h2>
            <p className="text-gray-700 mb-6 text-sm sm:text-base">
              Start improving your online store’s SEO today. Book a free 30-minute consultation and get your personalized audit from Radoms Digital.
            </p>

            <a
              href="/contact"
              className="inline-block bg-gradient-to-r from-[#EF3B36] to-[#FDCB1E] text-white font-bold py-3 px-6 sm:px-8 text-sm sm:text-base rounded-full shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300"
            >
              📞 Book a Free 30-Minute Call
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
