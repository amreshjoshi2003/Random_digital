"use client";

import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";

export default function PricingSection() {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("/contact");
  };

  const pricingData = [
    {
      title: "Lite",
      price: "$499",
      frequency: "Monthly",
      features: [
        "10 Targeted Keywords",
        "5 Unique Guest Post BackLinks",
        "On Page Optimization: 8 Pages",
        "Analytics & Tracking Set-up",
        "Quarterly Audit & Reporting",
        "-",
        "-"
      ],
      button: "ORDER NOW",
     buttonLink: "/contact?plan=basic"

    },
    {
      title: "Pro (Recommended)",
      price: "$999",
      frequency: "Monthly",
      features: [
        "20 Targeted Keywords",
        "10 Unique Guest Post BackLinks",
        "On Page Optimization: 8 Pages",
        "Analytics & Tracking Set-up",
        "Monthly Audit & Reporting",
        "Disavow & Cleanups - Every 6 Months",
        "Press Release: 6 Months"
      ],
      button: "ORDER NOW",
       buttonLink: "/contact?plan=Pro"
    },
    {
      title: "Enterprise",
      price: "$1499",
      frequency: "Monthly",
      features: [
        "30 Targeted Keywords",
        "15 Unique Guest Post BackLinks",
        "On Page Optimization: 20 Pages",
        "Analytics & Tracking Set-up",
        "Monthly Audit & Reporting",
        "Disavow & Cleanups - Every 3 Months",
        "Press Release: 3 Months"
      ],
      button: "ORDER NOW",
       buttonLink: "/contact?plan=Enterprise"
    },
  ];

  return (
    <>
      <Head>
        <title>Ecommerce SEO Packages | Radoms Digital</title>
        <meta
          name="description"
          content="Affordable Ecommerce SEO pricing packages from Radoms Digital. Lite, Pro, and Enterprise plans to grow your online store's traffic and sales."
        />
        <meta
          name="keywords"
          content="Ecommerce SEO Packages, SEO Pricing, Online Store SEO, Radoms Digital, SEO Monthly Plans"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="Ecommerce SEO Packages | Radoms Digital" />
        <meta
          property="og:description"
          content="Choose the best Ecommerce SEO plan for your online business. Transparent monthly pricing by Radoms Digital."
        />
        <meta property="og:image" content="/seo-pricing-banner.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/ecommerce-seo-pricing" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ecommerce SEO Packages | Radoms Digital" />
        <meta
          name="twitter:description"
          content="Transparent monthly Ecommerce SEO plans with guaranteed growth. Radoms Digital helps you increase rankings and sales."
        />
        <meta name="twitter:image" content="/seo-pricing-banner.jpg" />

        {/* Canonical */}
        <link rel="canonical" href="https://radomsdigital.com/ecommerce-seo-pricing" />

        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Ecommerce SEO Packages",
              description:
                "Radoms Digital offers transparent Ecommerce SEO pricing plans to help online stores improve traffic, rankings, and sales.",
              url: "https://radomsdigital.com/ecommerce-seo-pricing",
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

      <section className="bg-gray-100 py-16 px-4 sm:px-8 lg:px-20">
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white text-xl sm:text-2xl font-bold py-6 px-8 rounded-2xl shadow-2xl border-4 border-gold-400 flex flex-col items-center gap-2">
            <span className="text-gold-400 text-3xl font-extrabold tracking-wide drop-shadow-lg">20% OFF</span>
            <span className="font-medium text-lg sm:text-xl">on all SEO Service Plans</span>
            <span className="text-base font-normal text-gold-200 mt-2">Book your service now and get an instant 20% discount. Limited time only.</span>
            <a href="/contact" className="mt-4 inline-block bg-gold-400 hover:bg-gold-500 text-[#0f2027] font-bold py-2 px-6 rounded-full shadow transition-all duration-300 text-lg">Book Service</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-bold text-gray-800 mb-12 leading-tight">
            Monthly Packages for Ecommerce SEO
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {pricingData.map((plan, index) => (
              <div key={index} className="bg-gray-900 rounded-lg overflow-hidden shadow-md flex flex-col justify-between h-full">
                <div>
                  <div className="p-6 text-white text-lg font-semibold border-b border-gray-700">
                    {plan.title}
                  </div>
                  <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-6 text-white">
                    <p className="text-sm mb-2">{plan.frequency}</p>
                    <p className="text-3xl font-bold">{plan.price}</p>
                  </div>
                  <ul className="bg-white text-gray-800 text-sm leading-relaxed py-6 px-6 space-y-3 text-left min-h-[260px]">
                    {plan.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <Link href={plan.buttonLink} >
                <button
                  // onClick={handleRedirect}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3"
                >
                  {plan.button}
                </button>
              </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
