"use client";

import React from "react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { FaRocket, FaShieldAlt, FaClock } from "react-icons/fa";

export default function Page() {
  const router = useRouter();

  const services = [
    {
      title: "App Maintenance & Support",
      price: "$2,000/month",
      oldPrice: "$2,500/month",
      save: "Save $500/month",
      timeline: "Ongoing",
      features: [
        "24/7 proactive monitoring and issue resolution",
        "Regular bug fixes and software updates",
        "Continuous performance improvements",
        "Advanced security patch management",
        "Feature scaling and version upgrades",
        "Dedicated technical assistance and SLA-based support",
      ],
    },
    {
      title: "App Modernization & Upgrades",
      price: "$8,000",
      oldPrice: "$10,000",
      save: "Save $2,000",
      timeline: "2–4 weeks",
      features: [
        "UI/UX revamp for modern design systems",
        "Migration to latest frameworks and SDKs",
        "Improved speed and cloud readiness",
        "Integration of AI and automation tools",
        "Enhanced data security and scalability",
        "Cross-platform re-engineering (Android, iOS, Web)",
      ],
    },
    {
      title: "Custom App Development",
      price: "$15,000",
      oldPrice: "$18,750",
      save: "Save $3,750",
      timeline: "4–8 weeks",
      features: [
        "Native iOS and Android mobile applications",
        "Progressive Web App (PWA) development",
        "Custom APIs and cloud backend solutions",
        "Full-cycle software architecture & testing",
        "Enterprise-grade scalability & analytics integration",
        "Launch & post-deployment maintenance",
      ],
    },
  ];

  const handleServiceClick = (title) => {
    router.push(`?source=service&plan=${encodeURIComponent(title)}#contact`);
  };

  const handleCtaBooking = () => {
    router.push("#contact");
  };

  return (
    <>
      <Head>
        <title>App Development Services | Custom Mobile & Software Solutions</title>
        <meta
          name="description"
          content="Get expert app development services including maintenance, modernization, and new app builds. Save 20% today on mobile and software solutions tailored for global businesses."
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="bg-white text-black">
        {/* Services Section */}
        <section className="py-14 px-4 md:px-8 text-center">
          <div className="max-w-4xl mx-auto mb-16">
            <p className="bg-gradient-to-r from-[#0096C7] to-[#FFB347] inline-block text-white px-5 py-3 rounded-full font-semibold mb-6 tracking-wide shadow-md">
              ⚡ LIMITED TIME OFFER: 20% OFF ALL DEVELOPMENT SERVICES
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Professional App Development Services
            </h1>
            <p className="text-gray-600 text-lg md:text-xl">
              Empower your business with modern, scalable, and high-performance
              app solutions designed for growth and global impact.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {services.map((plan, idx) => (
              <article
                key={idx}
                onClick={() => handleServiceClick(plan.title)}
                className="relative cursor-pointer bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all text-left border border-gray-200 flex flex-col justify-between transform hover:scale-[1.02]"
              >
                {idx === 1 && (
                  <div className="absolute -top-5 left-5">
                    <span className="bg-white text-xs font-semibold px-4 py-2 rounded-full shadow-md flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 text-gradient"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                      >
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#F4A300" />
                            <stop offset="100%" stopColor="#FF4E50" />
                          </linearGradient>
                        </defs>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 8l3.09 6.26L21 9.27l-5.19 4.73L17.82 21 12 17.27 6.18 21l1.36-7L3 9.27l5.91-.01L12 2z"
                        />
                      </svg>
                      <span className="bg-gradient-to-r from-[#F4A300] to-[#FF4E50] bg-clip-text text-transparent">
                        Most Popular
                      </span>
                    </span>
                  </div>
                )}

                <div className="absolute -top-5 right-1 animate-slide-in group">
                  <span className="bg-[#22C55E] group-hover:bg-gradient-to-r group-hover:from-[#F4A300] group-hover:to-[#FF4E50] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md transition-all duration-300">
                    20% OFF
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">{plan.title}</h2>
                  <p className="text-gray-500 mb-4">Includes:</p>
                  <ul className="space-y-3 mb-5">
                    {plan.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 text-gray-700"
                      >
                        <FaShieldAlt className="text-[#0096C7]" aria-hidden />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="line-through text-gray-400">{plan.oldPrice}</p>
                  <p className="bg-[#FFB347] bg-opacity-20 text-[#FFB347] px-3 py-1 inline-block rounded-full mb-2 text-sm font-medium">
                    {plan.save}
                  </p>
                  <p className="text-3xl font-bold text-[#0096C7]">{plan.price}</p>
                  <p className="flex items-center gap-2 text-gray-500 mt-3">
                    <FaClock className="text-[#FFB347]" />
                    Timeline: {plan.timeline}
                  </p>
                </div>

                <div className="mt-8 flex justify-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleServiceClick(plan.title);
                    }}
                    className="bg-gradient-to-r from-[#F4A300] to-[#FF4E50] text-white py-4 px-8 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all hover:scale-105 w-full md:w-auto"
                  >
                    <FaRocket />
                    Book Now & Save 20%
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 px-4 md:px-8 flex justify-center">
          <div className="bg-[#F9F9F9] text-[#1F2937] p-8 md:p-12 rounded-3xl shadow-xl w-full max-w-5xl relative overflow-hidden transition-transform duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl">
            <div className="absolute top-1 right-1 bg-gradient-to-r from-[#F4A300] to-[#FF4E50] px-4 py-2 rounded-full text-sm flex items-center gap-2 text-white shadow-md">
              <FaClock />
              Offer ends Dec 31st
            </div>

            <div className="text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-snug">
                Ready to Build Your <span className="text-[#F4A300]">Next App</span>?
              </h2>
              <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-3xl mx-auto">
                Partner with <strong>Radoms Digital</strong> — a trusted app development company delivering 
                custom mobile, web, and enterprise solutions for businesses across the globe.
              </p>

              <div className="flex justify-center">
                <button
                  onClick={handleCtaBooking}
                  className="bg-gradient-to-r from-[#F4A300] to-[#FF4E50] hover:brightness-110 px-10 py-4 rounded-2xl text-white font-bold flex items-center gap-3 shadow-lg text-lg transition-all"
                >
                  <FaRocket />
                  Book Your Free Strategy Call
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
