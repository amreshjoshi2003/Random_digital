"use client";

import Image from "next/image";
import Head from "next/head";

export default function ProvenOrganicSEO() {
  return (
    <>
      <Head>
        <title>Proven Organic SEO Services | Radoms Digital</title>
        <meta
          name="description"
          content="Radoms Digital offers result-driven organic SEO services to increase your search rankings and drive qualified traffic to your business."
        />
        <meta
          name="keywords"
          content="Organic SEO, SEO Services, Radoms Digital SEO, SEO Specialists, Search Engine Optimization"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="Proven Organic SEO Services | Radoms Digital" />
        <meta
          property="og:description"
          content="Increase your website visibility and organic traffic with Radoms Digital's proven SEO strategies. Measurable results guaranteed."
        />
        <meta property="og:image" content="/seo-laptop.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/seo-services" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Proven Organic SEO Services | Radoms Digital" />
        <meta
          name="twitter:description"
          content="Increase your website visibility and organic traffic with Radoms Digital's proven SEO strategies. Measurable results guaranteed."
        />
        <meta name="twitter:image" content="/seo-laptop.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://radomsdigital.com/seo-services" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Radoms Digital SEO Services",
              url: "https://radomsdigital.com/seo-services",
              logo: "https://radomsdigital.com/logo.png",
              description:
                "Radoms Digital provides professional organic SEO services to boost your online visibility and rankings.",
              areaServed: "Global",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-XXXXXXXXXX",
                contactType: "Customer Service",
                email: "info@radomsdigital.com",
              },
              serviceType: "Organic SEO Services",
            }),
          }}
        />
      </Head>

      <section className="bg-gray-100 py-16 px-4 sm:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* Left Content */}
          <div className="flex-1 text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              <span className="border-l-4 border-yellow-400 pl-3">Proven Organic SEO</span>
            </h2>
            <p className="text-gray-700 mb-5 leading-relaxed">
              Get more qualified organic traffic on the search terms that matter the most to your business.
              At Radoms Digital, we achieve measurable results by working on every variable that impacts SERPs.
              Our SEO specialists are some of the best in the industry with a track record for growing successful businesses.
            </p>

            <ul className="text-gray-600 space-y-2">
              <li>• <span className="font-semibold text-gray-700">SEO Specialist</span></li>
              <li>• <span className="font-semibold text-gray-700">SEO Clients</span></li>
            </ul>
          </div>

          {/* Right Image */}
          <div className="flex-1">
            <Image
              src="/seo-laptop.jpg"
              alt="SEO Analytics"
              className="rounded-lg shadow-lg"
              width={600}
              height={400}
            />
          </div>

        </div>
      </section>
    </>
  );
}
