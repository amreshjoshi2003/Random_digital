"use client";

import React from "react";

export default function ReactNativeAppDevelopment() {
  return (
    <main className="bg-gradient-to-br from-slate-50 via-stone-100 to-emerald-50 min-h-screen py-12 px-4 sm:px-8 lg:px-32 text-slate-800">
      
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          <span className="text-[#F4A300]">Radoms</span>{" "}
          <span className="text-[#00A5B9]">Digital</span>
        </h1>
        <p className="text-lg text-slate-700 max-w-2xl mx-auto leading-relaxed">
          Build high-performance, cross-platform mobile apps with a single codebase. Our React Native experts deliver robust, scalable, and beautifully crafted apps for iOS and Android.
        </p>
      </section>

      {/* About React Native */}
      <section className="mb-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-[#00A5B9] mb-4">Why React Native?</h2>
        <p className="text-slate-700 mb-4">
          React Native is a powerful framework by Meta that allows developers to build mobile applications for both iOS and Android using a shared codebase. It brings the efficiency of web development into the mobile world with near-native performance.
        </p>
        <ul className="list-disc list-inside text-slate-700 space-y-2 pl-4">
          <li>Rapid development with cost-effective delivery</li>
          <li>Performance and feel similar to native apps</li>
          <li>Reusable components and code sharing</li>
          <li>Vibrant developer community</li>
          <li>Seamless native module integration</li>
        </ul>
      </section>

      {/* Services Offered */}
      <section className="mb-20 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold text-[#F4A300] mb-6 text-center">Our React Native Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: "📱", title: "Custom App Development", desc: "Tailored React Native apps for startups, SMBs, and enterprises." },
            { icon: "⚡", title: "App Migration & Upgrade", desc: "Migrate your existing apps or upgrade to the latest RN version." },
            { icon: "🔗", title: "API & 3rd-Party Integration", desc: "Enhance functionality by integrating essential services and APIs." },
            { icon: "🛠️", title: "Maintenance & Support", desc: "Bug fixes, performance optimization, and reliable support." },
            { icon: "🎨", title: "UI/UX Design", desc: "Delightful interfaces that keep users engaged and satisfied." },
            { icon: "🔒", title: "App Security", desc: "Robust protection of your mobile app and user data." },
          ].map(({ icon, title, desc }, i) => (
            <div key={i} className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-xl transition duration-300">
              <div className="text-4xl mb-3">{icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-[#00A5B9]">{title}</h3>
              <p className="text-sm text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center mt-20">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Ready to Build Your React Native App?</h2>
        <p className="text-slate-700 mb-6">Let’s bring your vision to life with expert engineering and beautiful design.</p>
        <a
          href="/contact"
          className="inline-block bg-gradient-to-r from-[#EB4335] to-[#F4B400] text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition duration-300"
        >
          📞 Book a Free 30-Minute Call
        </a>
      </section>
    </main>
  );
}
