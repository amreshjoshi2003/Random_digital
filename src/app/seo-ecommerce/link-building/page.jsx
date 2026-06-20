import React from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Link Building Services | Radoms Digital",
  description:
    "Earn high-quality backlinks with Radoms Digital's ethical link building services. Increase domain authority, drive traffic, and improve SEO rankings.",
  keywords:
    "Link Building Services, High Authority Backlinks, White Hat SEO, Guest Posting, SEO Link Building, Outreach Backlinks, Radoms Digital",
  openGraph: {
    title: "Link Building Services | Radoms Digital",
    description:
      "Boost your website's authority with Radoms Digital's ethical, white-hat link building strategies. Get real backlinks and SEO growth.",
    url: "https://www.radomsdigital.com/seo-ecommerce/link-building",
    images: [
      {
        url: "/link-building-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Link Building Cover",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Link Building Services | Radoms Digital",
    description:
      "Radoms Digital offers professional link building services to help your website rank higher with safe and effective backlink strategies.",
    images: ["/link-building-cover.jpg"],
    site: "@radomsdigital",
    creator: "@radomsdigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/seo-ecommerce/link-building",
  },
};

export default function LinkBuildingPage() {
  return (
    <>
      {/* JSON-LD Schema remains here for structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Link Building Services",
            description:
              "Radoms Digital offers professional white-hat link building services for eCommerce, SaaS, and local businesses—focusing on manual outreach, guest posting, and high-authority backlinks.",
            url: "https://radomsdigital.com/seo-ecommerce/link-building",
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
            serviceType: "Link Building",
          }),
        }}
      />

      <div className="min-h-screen bg-gradient-to-b from-white to-[#e8f2f3] py-16 px-4 sm:px-6 md:px-12 lg:px-24 text-gray-800">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4A300] mb-6 border-l-8 border-[#F4A300] pl-4">
            Link Building Services
          </h1>
          <p className="text-base sm:text-lg text-gray-700 mb-10">
            Build lasting SEO authority with Radoms Digital’s ethical, white-hat link building services. We secure high-quality backlinks through proven outreach, helping you rank higher on Google and drive sustainable growth.
          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-12">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#00A5B9] mb-4">
              What We Offer
            </h2>
            <ul className="list-disc pl-5 sm:pl-6 text-gray-700 space-y-2 text-sm sm:text-base">
              <li>Manual outreach to high-authority, relevant websites</li>
              <li>Influencer & partner link acquisition</li>
              <li>Guest posting on reputable platforms</li>
              <li>Competitor backlink gap analysis</li>
              <li>White-hat link building strategies (Google-safe)</li>
              <li>Transparent, detailed reporting</li>
              <li>Scalable strategies for startups & enterprises</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Why Link Building Matters
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">
                Backlinks remain one of Google’s top ranking factors. High-quality links increase your domain authority, boost search visibility, and drive referral traffic—helping you outrank competitors and grow faster.
              </p>
            </div>

            <div className="bg-[#fef7ea] rounded-xl p-6 sm:p-8 shadow-md">
              <h3 className="text-lg sm:text-xl font-bold text-[#F4A300] mb-2">
                Our Link Building Process
              </h3>
              <ol className="list-decimal pl-5 sm:pl-6 text-gray-700 space-y-1 text-sm sm:text-base">
                <li>Identify niche-relevant, high-authority websites</li>
                <li>Personalized outreach and relationship building</li>
                <li>Content creation for guest posts (if needed)</li>
                <li>Secure backlinks with contextual placement</li>
                <li>Monitor results & provide transparent monthly reports</li>
              </ol>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-[#00A5B9] mb-4">
              Grow Your Authority with Quality Links
            </h2>
            <p className="text-gray-700 mb-6 text-sm sm:text-base max-w-3xl mx-auto">
              Ready to increase your search rankings? Contact Radoms Digital today for a custom link building strategy and start earning powerful backlinks!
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
    </>
  );
}
