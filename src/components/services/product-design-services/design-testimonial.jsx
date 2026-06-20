"use client";

import { testimonials } from "@/data/service/product-design-service";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { MdOutlineFormatQuote } from "react-icons/md";

export default function DesignTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#FCFEFF] to-[#F5F5F5] relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.1),transparent_70%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block mx-auto mb-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-12 h-1 bg-orange-500 rounded-full" />
              <h3 className="text-orange-500 font-medium uppercase tracking-wider">
                Testimonials
              </h3>
              <div className="w-12 h-1 bg-orange-500 rounded-full" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
            What Our <span className="text-orange-500">Clients Say</span>
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our clients
            have to say about our design services.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg blur-xl opacity-20" />
            <motion.div
              className="relative bg-gray-50 backdrop-blur-sm rounded-lg border border-zinc-800 p-8 md:p-12"
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-orange-500 mb-6">
                <MdOutlineFormatQuote className="h-12 w-12 opacity-50" />
              </div>
              <blockquote className="text-xl md:text-2xl font-light italic mb-8 text-[#0b8494]">
                {`"${testimonials[currentIndex].quote}"`}
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white mr-4">
                  {testimonials[currentIndex].author.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-black">
                    {testimonials[currentIndex].author}
                  </div>
                  <div className="text-gray-800">
                    {testimonials[currentIndex].position},{" "}
                    {testimonials[currentIndex].company}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center mt-8 space-x-4">
            <motion.button
              onClick={prevTestimonial}
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-orange-500 flex items-center justify-center text-white hover:text-black transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaAngleLeft className="h-5 w-5" />
            </motion.button>
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentIndex === index
                      ? "w-6 bg-orange-500"
                      : "bg-zinc-700 hover:bg-orange-500/50"
                  }`}
                />
              ))}
            </div>
            <motion.button
              onClick={nextTestimonial}
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-orange-500 flex items-center justify-center text-white hover:text-black transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaAngleRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
