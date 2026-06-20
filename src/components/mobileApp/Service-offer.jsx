"use client";

import React from "react";
import { FaSearch, FaCode, FaShoppingCart, FaLink, FaFileAlt, FaChartBar } from "react-icons/fa";
import Link from "next/link";
import Head from "next/head";

export default function ServiceOffer() {
  const services = [
    {
      icon: <FaSearch size={40} className="text-indigo-600" />,
      title: "Keyword Research",
      description:
        "We compile a list of keywords based on search volume and keyword difficulty using comprehensive SEO tools and industry knowledge.",
      link: "/seo-ecommerce/keyword-research"
    },
    {
      icon: <FaCode size={40} className="text-green-600" />,
      title: "Technical Website Analysis",
      description:
        "Review website code, suggest improvements for image optimization, speed, and on-page SEO elements like meta tags, title tags, and XML sitemaps.",
      link: "/seo-ecommerce/technical-analysis"
    },
    {
      icon: <FaShoppingCart size={40} className="text-pink-600" />,
      title: "Complete eCommerce SEO Audit",
      description:
        "Conduct a complete audit of the website covering current status, backlinks, keyword analysis, competitor analysis, and forward recommendations.",
      link: "/seo-ecommerce/audit"
    },
    {
      icon: <FaLink size={40} className="text-blue-600" />,
      title: "Link Building",
      description:
        "White label link building through manual outreach and influencer partnerships to help you get high-quality backlinks and boost rankings.",
      link: "/seo-ecommerce/link-building"
    },
    {
      icon: <FaFileAlt size={40} className="text-red-600" />,
      title: "Content Audit",
      description:
        "We review site content, identify duplicate content, and provide actionable changes to optimize with target keywords while maintaining blog sections.",
      link: "/seo-ecommerce/content-audit"
    },
    {
      icon: <FaChartBar size={40} className="text-yellow-500" />,
      title: "Reporting",
      description:
        "We deliver transparent SEO activity reports and monthly progress updates, with a dedicated account manager for personalized support.",
      link: "/seo-ecommerce/reporting"
    },
  ];

  return (
    <>
      <Head>
        <title>SEO & eCommerce Services | Radoms Digital</title>
        <meta
          name="description"
          content="Radoms Digital offers comprehensive SEO and eCommerce services including keyword research, technical analysis, content audit, link building, and detailed reporting."
        />
        <meta
          name="keywords"
          content="SEO Services, eCommerce SEO, Keyword Research, Link Building, Content Audit, Technical SEO, Radoms Digital"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="SEO & eCommerce Services | Radoms Digital" />
        <meta
          property="og:description"
          content="Grow your online business with Radoms Digital's expert SEO and eCommerce services. Transparent audits, keyword strategy, and link building."
        />
        <meta property="og:image" content="/seo-service-cover.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/seo-ecommerce" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SEO & eCommerce Services | Radoms Digital" />
        <meta
          name="twitter:description"
          content="Grow your online business with Radoms Digital's expert SEO and eCommerce services. Transparent audits, keyword strategy, and link building."
        />
        <meta name="twitter:image" content="/seo-service-cover.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://radomsdigital.com/seo-ecommerce" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "SEO & eCommerce Services",
              provider: {
                "@type": "Organization",
                name: "Radoms Digital",
                url: "https://radomsdigital.com",
                logo: "https://radomsdigital.com/logo.png",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+91-94157 70571",
                  contactType: "Customer Service",
                  email: "info@radomsdigital.com",
                },
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "SEO & eCommerce Solutions",
                itemListElement: services.map((service) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: service.title,
                    description: service.description,
                    url: `https://radomsdigital.com${service.link}`
                  }
                }))
              }
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-white to-gray-100">
        <main className="py-16 px-6 md:px-24">
          <h2 className="text-4xl font-bold mb-12 text-gray-800 border-l-4 border-indigo-600 pl-4">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                href={service.link}
                key={index}
                className="block focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-2xl"
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 p-8 text-center border border-gray-200 cursor-pointer">
                  <div className="mb-5">{service.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
