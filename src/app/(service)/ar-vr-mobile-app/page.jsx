"use client";

import React from "react";

export default function ARVRMobileAppDevelopment() {
  return (
    <main className="bg-gradient-to-br from-white via-gray-50 to-gray-100 min-h-screen py-12 px-4 sm:px-8 lg:px-24 xl:px-32 text-black">

      {/* Hero Section */}
      <section className="text-center mb-16 px-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          AR/VR Mobile App Development
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          At <span className="font-semibold text-[#007b8a]">NextWave Technologies</span>, we empower businesses to step into the future with cutting-edge Augmented Reality (AR) and Virtual Reality (VR) mobile solutions. Our immersive digital experiences are designed to captivate, educate, and elevate user engagement across diverse industries.
        </p>
      </section>

      {/* About AR/VR Apps */}
      <section className="mb-16 max-w-5xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-5">What Are AR/VR Mobile Apps?</h2>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-4">
          AR/VR mobile apps blend digital content with the real world (AR) or create fully immersive virtual environments (VR). These technologies are revolutionizing gaming, education, retail, healthcare, real estate, and more.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-3 text-sm sm:text-base md:text-lg leading-relaxed">
          <li>Immersive user experiences</li>
          <li>Enhanced engagement and retention</li>
          <li>Innovative marketing and training tools</li>
          <li>Real-time interaction and visualization</li>
          <li>Cross-industry applications</li>
        </ul>
      </section>

      {/* Services Offered */}
      <section className="mb-16 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">Our AR/VR App Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            { icon: "🕶️", title: "Custom AR App Development", desc: "Build interactive AR apps for retail, education, marketing, and more, blending digital content with the real world." },
            { icon: "🎮", title: "VR App Development", desc: "Create immersive VR experiences for gaming, training, real estate, and virtual tours with stunning visuals and interactivity." },
            { icon: "🔗", title: "Integration with Wearables", desc: "Connect AR/VR apps with smart glasses, headsets, and other wearables for next-level experiences." },
            { icon: "📊", title: "3D Visualization & Prototyping", desc: "Showcase products, spaces, or concepts in 3D for marketing, sales, or design validation." },
            { icon: "🛠️", title: "Maintenance & Support", desc: "Ongoing support, updates, and optimization to keep your AR/VR apps running smoothly." },
            { icon: "🎨", title: "UI/UX for Immersive Apps", desc: "Designing intuitive, engaging interfaces for AR/VR to maximize user comfort and delight." },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 sm:p-8 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 ease-in-out border border-gray-200"
            >
              <span className="text-4xl sm:text-5xl mb-4">{service.icon}</span>
              <h3 className="font-semibold text-lg sm:text-xl mb-3 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center mt-20 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#007b8a] mb-4">
          Ready to Build Your AR/VR App?
        </h2>
        <p className="text-base sm:text-lg text-gray-700 mb-8">
          Contact our AR/VR specialists to discuss your vision and get a free consultation.
        </p>
        <a
          href="/contact"
          className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white font-semibold py-3 px-6 sm:px-8 rounded-full shadow-md hover:opacity-90 transition-all duration-300"
        >
          📞 Book a Free 30-Minute Call
        </a>
      </section>

    </main>
  );
}
