"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Star } from "lucide-react";

const ShopifyHero = () => {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("/contact");
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] px-6">
      <div className="text-center max-w-4xl mx-auto">
        
        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-4 py-2 mb-4 shadow-lg">
          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-medium">
            Trusted by 500+ E-commerce Brands
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-snug">
          Supercharge Your{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent">
            Shopify Store
          </span>{" "}
          with World-Class Development
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8">
          We craft high-performance Shopify stores engineered for maximum conversions and seamless user experiences. From strategically optimized product pages to lightning-fast checkout flows, every detail is precision-built to elevate your brand and maximize revenue growth.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <button
            onClick={handleRedirect}
            className="group bg-gradient-to-r from-orange-400 to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          >
            Explore Services
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={handleRedirect}
            className="group bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-white font-semibold px-6 py-3 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
          >
            Get Free Quote
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-2xl mx-auto">
          {[
            { value: "500+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "$50M+", label: "Revenue Generated" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-lg rounded-xl p-5 text-center border border-white/10 hover:border-cyan-400/60 transition hover:scale-105 shadow-md"
            >
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {item.value}
              </div>
              <div className="text-white/70 text-sm sm:text-base">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopifyHero;
