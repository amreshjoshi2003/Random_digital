"use client";
import React, { useState } from "react";

const teamMembers = [
  { name: "Ravi Kumar", role: "Chief Executive Officer", img: "/coreteam/Ravi sir .png" },
  { name: "Amresh Joshi", role: "Marketing Manager", img: "/coreteam/amreshjoshi.png" },
  { name: "Akansha Kesarwani", role: "Full-Stack Developer", img: "/coreteam/Akansha-Kesarwani.jpg" },
  { name: "Akash Tripathi", role: "Quality Engineer", img: "/coreteam/Akash Tripathi.jpg" },
  { name: "Ankit Kumar", role: "Full-Stack Developer", img: "/coreteam/ankit kumar .png" },
  { name: "Jaswant Yadav", role: "Full-Stack Developer", img: "/coreteam/Jaswant-yadav.jpg" },
  { name: "Pushpa Mahto", role: "Full-Stack Developer", img: "/coreteam/Pushpa_Mahto.jpg" },
  { name: "Raju Yadav", role: "Full-Stack Developer", img: "/coreteam/Raju-yadav.png" },
  { name: "Ranvijay Singh", role: "Full-Stack Developer", img: "/coreteam/Ranvijay Singh.jpg" },
  { name: "Tejshree Patnure", role: "Full-Stack Developer", img: "/coreteam/Tejshree Patnure.png" },
  { name: "Ravi Kumar Sahani", role: "Lead Digital Marketing Expert", img: "/coreteam/ravi kumar sahani.jpg" },
];

const founder = [
  {
    name: "Mamta",
    role: "Co-Founder",
    img: "/coreteam/Mamta.png",
    bio: "With over 5 years of leadership in technology and innovation, Mamta drives our mission to transform businesses through cutting-edge AI solutions.",
  },
  {
    name: "Divya",
    role: "Co-Founder",
    img: "/coreteam/Divya.png",
    bio: "With a decade of expertise in software architecture and AI development, Divya leads our technical vision, ensuring robust and scalable solutions.",
  },
  {
    name: "Pooja",
    role: "Co-Founder",
    img: "/coreteam/pooja.png",
    bio: "With extensive experience in strategic planning and innovation, Pooja guides our team to deliver impactful digital solutions.",
  },
];

const testimonials = [
  {
    quote: "Radoms Digital transformed our operations with a fantastic web app. Professional and detail-oriented throughout. Highly recommend!",
    author: "Archana ",
    role: "CFO of Acme Co",
  },
  {
    quote: "The mobile app Radoms Digital developed is intuitive and robust. Their team was responsive and understood our vision perfectly.",
    author: "Benjamin",
    role: "COO of DEF Corp",
  },
  {
    quote: "Exceptional web app delivery by Radoms Digital. Seamless user experience and great project management. Reliable partner!",
    author: "James",
    role: "CTO of 456 Enterprises",
  },
];

export default function TeamSection() {
  const [activeSection, setActiveSection] = useState("team");

  const chunkArray = (arr, sizes) => {
    let result = [];
    let index = 0;
    sizes.forEach((size) => {
      result.push(arr.slice(index, index + size));
      index += size;
    });
    return result;
  };

  // Adjusted to handle 11 team members (e.g., 4, 4, 3)
  const rows = chunkArray(teamMembers, [4, 4, 3]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-white font-sans">
      {/* ===== HEADER & NAVIGATION ===== */}
      <header className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center">
          <nav className="flex space-x-2">
            <button
              onClick={() => setActiveSection("company")}
              className={`flex items-center px-5 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-200 ${
                activeSection === "company" ? "bg-teal-500 text-white hover:bg-teal-600" : ""
              }`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h18M3 12h18m-9 5h9" />
              </svg>
              Company
            </button>
            <button
              onClick={() => setActiveSection("team")}
              className={`flex items-center px-6 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === "team" ? "bg-teal-500 text-white hover:bg-teal-600 font-semibold" : "text-gray-700 hover:bg-gray-100"
              } transition-colors duration-200`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 18c-1.11 0-2-.89-2-2V6a2 2 0 012-2h8a2 2 0 012 2v8m-3 4v-2a2 2 0 00-2-2H9a2 2 0 00-2 2v2m7 0h5"
                />
              </svg>
              Team
            </button>
            <button
              onClick={() => setActiveSection("founder")}
              className={`flex items-center px-5 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-200 ${
                activeSection === "founder" ? "bg-teal-500 text-white hover:bg-teal-600" : ""
              }`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Founders
            </button>
          </nav>
        </div>
      </header>

      {/* ===== CONTENT SECTION ===== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {activeSection === "company" && (
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">About Us</h1>
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-6">
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  At Radoms Digital, we’re the architects of digital innovation. Specializing in web and app development, artificial intelligence, and a spectrum of IT services, we’re dedicated to shaping the future of technology.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  With a customer-centric approach, we craft tailored solutions that empower businesses to thrive in the digital age. Our team of experts combines creativity with technical prowess to deliver cutting-edge solutions that exceed expectations. From conceptualization to execution, we&apos;re committed to bringing your vision to life and driving measurable results.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  Join us on the journey to redefine possibilities and unlock the full potential of your digital endeavors. We specialize in end-to-end web development services, delivering fast, responsive, and scalable websites tailored to your business goals—whether it&apos;s an e-commerce platform or a corporate site, we craft intuitive, visually appealing digital experiences that captivate and convert.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  We empower businesses with next-gen AI intelligence, building intelligent solutions that elevate operations. Our mobile app development services create scalable, cross-platform apps, backed by 100% confidentiality and NDA guarantees.
                </p>
              </div>

              {/* Core Values */}
              <div className="mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Core Values</h2>
                <ul className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <li className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Customer-Centric</h3>
                    <p className="text-gray-600 text-sm">Tailored solutions that put your needs first.</p>
                  </li>
                  <li className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Innovation</h3>
                    <p className="text-gray-600 text-sm">Pushing boundaries with cutting-edge technology.</p>
                  </li>
                  <li className="bg-white p-6 rounded-lg shadow-md border-l-4 border-teal-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">Integrity</h3>
                    <p className="text-gray-600 text-sm">100% confidentiality and trust in every partnership.</p>
                  </li>
                </ul>
              </div>

              {/* Achievements */}
              <div className="mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Achievements</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                  <div className="text-center bg-white p-6 rounded-lg shadow-md">
                    <div className="text-4xl font-bold text-teal-600 mb-2">150+</div>
                    <p className="text-gray-600">Projects Completed</p>
                  </div>
                  <div className="text-center bg-white p-6 rounded-lg shadow-md">
                    <div className="text-4xl font-bold text-teal-600 mb-2">100+</div>
                    <p className="text-gray-600">Happy Clients</p>
                  </div>
                  <div className="text-center bg-white p-6 rounded-lg shadow-md">
                    <div className="text-4xl font-bold text-teal-600 mb-2">5+</div>
                    <p className="text-gray-600">Years in Business</p>
                  </div>
                </div>
              </div>

              {/* Testimonials (NO IMAGES) */}
              <div className="mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                  {testimonials.map((testimonial, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-lg shadow-md text-center">
                      <p className="text-gray-600 italic mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                      <h3 className="font-semibold text-gray-800">{testimonial.author}</h3>
                      <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-12 text-center">
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                  Ready to unlock the full potential of your digital endeavors? Partner with Radoms Digital today.
                </p>
                <a
                  href="mailto:info@radomsdigital.com"
                  className="inline-block bg-teal-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-teal-700 transition-colors duration-200"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Team Section */}
        {activeSection === "team" && (
          <div>
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">Our Team</h1>
              <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-base sm:text-lg leading-relaxed">
                A diverse group of experts dedicated to driving innovation and delivering excellence in every project.
              </p>
            </div>
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid gap-8 sm:gap-10 lg:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8"
              >
                {row.map((member, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="flex justify-center mb-4">
                      <img
                        src={member.img}
                        alt={member.name}
                        className="w-28 h-28 object-cover rounded-full border-2 border-teal-200"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                    <p className="mt-2 text-gray-500 text-sm">{member.role}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Founder Section */}
        {activeSection === "founder" && (
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">Our Founders</h1>
            <div className="mt-10 grid gap-8 sm:gap-10 lg:gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {founder.map((founder, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <img
                    src={founder.img}
                    alt={founder.name}
                    className="w-40 h-40 object-cover rounded-full border-2 border-teal-200"
                  />
                  <h3 className="mt-6 text-2xl font-semibold text-gray-800">{founder.name}</h3>
                  <p className="mt-2 text-gray-500 text-sm">{founder.role}</p>
                  <p className="mt-6 max-w-2xl mx-auto text-gray-600 text-base leading-relaxed">{founder.bio}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
