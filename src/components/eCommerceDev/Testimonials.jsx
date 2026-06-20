"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    company: "BoutiqueStyles",
    location: "New York, NY",
    content:
      "They increased our conversion rate by 45% through custom checkout optimization. The team understood our needs perfectly and delivered beyond expectations.",
    rating: 5,
    revenue: "$2.3M ARR",
    image: null, // Prevent static export error if placeholder is missing
  },
  {
    name: "Mike Chen",
    role: "CTO",
    company: "TechGear Pro",
    location: "San Francisco, CA",
    content:
      "The headless commerce solution they built allowed us to scale from $500K to $5M in revenue. Their technical expertise is unmatched.",
    rating: 5,
    revenue: "$5M ARR",
    image: null,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder",
    company: "EcoLife Products",
    location: "Austin, TX",
    content:
      "Performance optimization reduced our bounce rate by 60%. Site speed went from 4.2s to 1.1s load time. Amazing results!",
    rating: 5,
    revenue: "$1.8M ARR",
    image: null,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#fcfbff] to-[#f7f5ff] text-gray-900 relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute -top-10 left-10 w-72 h-72 bg-orange-100 opacity-20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-200 opacity-20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 text-sm bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 rounded-full font-semibold shadow">
            Client Success Stories
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold mt-4 mb-6 tracking-tight">
            Trusted by Growing eCommerce Businesses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how we&apos;ve helped US eCommerce companies achieve remarkable growth through custom development and optimization strategies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/60 backdrop-blur-lg border border-white/40 rounded-3xl p-8 space-y-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 text-orange-300" />

              {/* Star Rating */}
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                  />
                ))}
              </div>

              {/* Testimonial Content */}
              <p className="text-gray-800 text-base leading-relaxed">
                {testimonial.content}
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-700 overflow-hidden ring-1 ring-gray-300 shadow">
                  {testimonial.image ? (
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={100}
                      height={100}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()
                  )}
                </div>

                {/* Name and Info */}
                <div className="flex-1">
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">
                    {testimonial.role ? `${testimonial.role}, ` : ""}
                    {testimonial.company}
                  </div>
                  <div className="text-xs text-gray-400">{testimonial.location}</div>
                </div>

                {/* Revenue Badge */}
                <div className="text-xs font-semibold bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-700 px-3 py-1 rounded-full shadow-inner">
                  {testimonial.revenue}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
