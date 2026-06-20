"use client";

import React from "react";
import Head from "next/head";
import { 
  FaSearch, 
  FaCode, 
  FaShoppingCart, 
  FaLink, 
  FaFileAlt, 
  FaChartBar 
} from "react-icons/fa";
import Link from "next/link";

export default function ServiceOffer() {
  const services = [
    {
      icon: <FaSearch size={40} className="text-blue-600" />,
      title: "Keyword Research",
      description:
        "We craft a precise keyword strategy using advanced SEO tools—targeting search intent, competition, and growth opportunities for your business.",
      link: "/seo-ecommerce/keyword-research",
    },
    {
      icon: <FaCode size={40} className="text-green-600" />,
      title: "Technical Website Analysis",
      description:
        "A comprehensive technical audit to optimize your website’s speed, structure, and health—ensuring search engines and users experience seamless performance.",
      link: "/seo-ecommerce/technical-analysis",
    },
    {
      icon: <FaShoppingCart size={40} className="text-purple-600" />,
      title: "Complete eCommerce SEO Audit",
      description:
        "An in-depth evaluation of your online store—covering site architecture, backlinks, keywords, and competitors—to boost visibility and sales.",
      link: "/seo-ecommerce/audit",
    },
    {
      icon: <FaLink size={40} className="text-pink-600" />,
      title: "Link Building",
      description:
        "Strategic outreach and authentic partnerships that earn powerful backlinks—enhancing domain authority and driving long-term SEO success.",
      link: "/seo-ecommerce/link-building",
    },
    {
      icon: <FaFileAlt size={40} className="text-orange-600" />,
      title: "Content Audit",
      description:
        "We assess and refine your content to ensure originality, keyword relevance, and SEO-friendly structure—maximizing engagement and rankings.",
      link: "/seo-ecommerce/content-audit",
    },
    {
      icon: <FaChartBar size={40} className="text-red-600" />,
      title: "Transparent Reporting",
      description:
        "Receive clear, actionable reports with key metrics and progress updates—plus expert insights from your dedicated SEO specialist.",
      link: "/seo-ecommerce/reporting",
    },
  ];

  return (
    <>
      <Head>
        <title>Core Ecommerce SEO Services | Radoms Digital</title>
        <meta
          name="description"
          content="Explore Radoms Digital's core ecommerce SEO services—keyword research, technical audit, link building, content optimization, and transparent reporting for online store growth."
        />
        <meta
          name="keywords"
          content="Ecommerce SEO Services, Keyword Research, Technical SEO, SEO Audit, Link Building, SEO Reporting, Radoms Digital"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="Core Ecommerce SEO Services | Radoms Digital" />
        <meta
          property="og:description"
          content="Boost your online store's traffic with Radoms Digital's advanced ecommerce SEO services: audits, link building, and keyword strategy."
        />
        <meta property="og:image" content="/seo-services-banner.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/seo-ecommerce/services" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Core Ecommerce SEO Services | Radoms Digital" />
        <meta
          name="twitter:description"
          content="Get professional ecommerce SEO services—technical analysis, content audit, link building, and more. Partner with Radoms Digital."
        />
        <meta name="twitter:image" content="/seo-services-banner.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://radomsdigital.com/seo-ecommerce/services" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Ecommerce SEO Services",
              description:
                "Radoms Digital provides keyword research, technical SEO, link building, and transparent reporting for ecommerce businesses.",
              url: "https://radomsdigital.com/seo-ecommerce/services",
              provider: {
                "@type": "Organization",
                name: "Radoms Digital",
                url: "https://radomsdigital.com",
                logo: "https://radomsdigital.com/logo.png",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+91-94157 70571",
                  contactType: "Sales",
                  email: "info@radomsdigital.com",
                },
              },
              areaServed: "Global",
              serviceType: "Ecommerce SEO",
            }),
          }}
        />
      </Head>

      <section className="py-16 px-4 sm:px-6 lg:px-20 bg-gradient-to-br from-gray-100 to-gray-50">
        <h2 className="text-4xl font-extrabold mb-12 text-gray-800 border-l-8 border-yellow-500 pl-4 leading-tight">
          Our Core SEO Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link href={service.link} key={index} className="block focus:outline-none focus:ring-2 focus:ring-yellow-500 rounded-2xl">
              <div
                className="bg-white rounded-2xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 border border-gray-200 p-8 text-center cursor-pointer"
                tabIndex={0}
                role="button"
              >
                <div className="mb-5">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 tracking-wide">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-base leading-relaxed tracking-tight">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
