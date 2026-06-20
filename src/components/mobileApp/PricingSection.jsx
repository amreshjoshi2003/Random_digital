"use client";

import { useRouter } from "next/navigation";
import Head from "next/head";

export default function PricingSection() {
  const router = useRouter();

  const handleRedirect = (plan) => {
    router.push(`/contact?plan=${plan}`);
  };

  return (
    <>
      <Head>
        <title>Transparent Pricing for Mobile App Development | Radoms Digital</title>
        <meta
          name="description"
          content="Flexible mobile app development pricing plans from Radoms Digital. Hire developers hourly, monthly, or build a team. No hidden charges."
        />
        <meta
          name="keywords"
          content="Mobile App Development Pricing, Hire Developers, Dedicated Team, Hourly Developers, Radoms Digital Pricing"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Flexible Pricing for App Development | Radoms Digital" />
        <meta
          property="og:description"
          content="Hire experienced developers hourly, monthly, or as a team with transparent pricing. No hidden fees. Satisfaction guaranteed."
        />
        <meta property="og:image" content="/seo-thumbnail.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/pricing" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Flexible Pricing for App Development | Radoms Digital" />
        <meta
          name="twitter:description"
          content="Hire experienced developers hourly, monthly, or as a team with transparent pricing. No hidden fees. Satisfaction guaranteed."
        />
        <meta name="twitter:image" content="/seo-thumbnail.jpg" />
        <link rel="canonical" href="https://radomsdigital.com/pricing" />
      </Head>

      <section className="bg-gray-50 py-16 px-4 sm:px-8 lg:px-20">
        <div className="max-w-3xl mx-auto mb-10">
          <div className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white text-xl sm:text-2xl font-bold py-6 px-8 rounded-2xl shadow-2xl border-4 border-gold-400 flex flex-col items-center gap-2">
            <span className="text-gold-400 text-3xl font-extrabold tracking-wide drop-shadow-lg">20% OFF</span>
            <span className="font-medium text-lg sm:text-xl">on all Mobile App Development Plans</span>
            <span className="text-base font-normal text-gold-200 mt-2">Book your service now and get an instant 20% discount. Limited time only.</span>
            <a href="/contact" className="mt-4 inline-block bg-gold-400 hover:bg-gold-500 text-[#0f2027] font-bold py-2 px-6 rounded-full shadow transition-all duration-300 text-lg">Book Service</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-800 mb-8 sm:mb-12 leading-snug px-2">
            <span className="border-l-4 border-emerald-500 pl-3 inline-block">
              Easy, Transparent Pricing – As Per Your Need
            </span>
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {/* Hourly Plan */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between border border-gray-200">
              <div>
                <h3 className="text-base sm:text-lg font-semibold bg-gray-900 text-white py-2 px-4 rounded mb-4 sm:mb-5 inline-block tracking-wide">
                  $20 Hourly (USD)
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                  Rockstar programmers with 3-8 years of experience working for solo founders, startups & large enterprises.
                </p>
                <p className="text-xs text-gray-500 mb-6 sm:mb-8">Onsite or Remote Support</p>
              </div>
              <button
                onClick={() => handleRedirect("hourly")}
                className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white py-3 px-6 sm:px-8 rounded-full font-semibold shadow-md hover:from-yellow-500 hover:via-orange-500 hover:to-red-500 transition-all duration-300 w-full"
              >
                Get a FREE Quote
              </button>
            </div>

            {/* Monthly Developer Plan */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between border border-gray-200">
              <div>
                <h3 className="text-base sm:text-lg font-semibold bg-gray-900 text-white py-2 px-4 rounded mb-4 sm:mb-5 inline-block tracking-wide">
                  $2499 Monthly
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                  Rockstar programmers with 3-8 years of app programming experience. 160 hours monthly.
                </p>
                <p className="text-xs text-gray-500 mb-6 sm:mb-8">If you are not happy, you will not be invoiced</p>
              </div>
              <button
                onClick={() => handleRedirect("monthly-developer")}
                className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white py-3 px-6 sm:px-8 rounded-full font-semibold shadow-md hover:from-yellow-500 hover:via-orange-500 hover:to-red-500 transition-all duration-300 w-full"
              >
                Get a FREE Quote
              </button>
            </div>

            {/* Dedicated Team Plan */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between border border-gray-200">
              <div>
                <h3 className="text-base sm:text-lg font-semibold bg-gray-900 text-white py-2 px-4 rounded mb-4 sm:mb-5 inline-block tracking-wide">
                  $9,999 Monthly
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                  Build a team of 5 Rockstar Scrum Developers. No long-term agreements.
                </p>
                <p className="text-xs text-gray-500 mb-6 sm:mb-8">We invoice on your satisfaction only</p>
              </div>
              <button
                onClick={() => handleRedirect("dedicated-team")}
                className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white py-3 px-6 sm:px-8 rounded-full font-semibold shadow-md hover:from-yellow-500 hover:via-orange-500 hover:to-red-500 transition-all duration-300 w-full"
              >
                Get a FREE Quote
              </button>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
