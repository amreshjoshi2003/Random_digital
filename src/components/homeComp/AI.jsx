"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

const Ai = ({ caption, titleFirst, titleSecond, description, imageSrc, imageAlt }) => {
  const [showFull, setShowFull] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const update = () => setIsDesktop(window.innerWidth >= 1024);
      update();
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
  }, []);

  const shortDescription =
    description.length > 90
      ? description.substring(0, description.indexOf(".", 60) + 1) || description.substring(0, 90) + "..."
      : description;

  return (
    <section className="pt-10 pb-10 bg-gradient-to-b from-white via-slate-50 to-white text-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Text Section */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-block mb-3 px-4 py-1 text-sm font-semibold border border-indigo-500/30 text-indigo-500 bg-white shadow rounded-tr-lg rounded-bl-lg">
              {caption}
            </div>

            {/* Mobile Image */}
            <div className="mx-auto max-w-xs mb-4 sm:max-w-md lg:hidden">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={400}
                height={400}
                className="rounded-xl object-contain w-full h-auto shadow-md"
              />
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 leading-tight tracking-tight">
              {titleFirst}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">
                {titleSecond}
              </span>
            </h1>

            <div className="mt-4 max-w-2xl mx-auto lg:mx-0 text-gray-700">
              <p className="text-base sm:text-lg mb-4 leading-relaxed">
                {isDesktop || showFull ? description : shortDescription}
              </p>

              {!isDesktop && !showFull && (
                <button
                  onClick={() => setShowFull(true)}
                  className="mt-2 inline-block px-5 py-2 text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 rounded-full shadow transition-all duration-300"
                >
                  Read More
                </button>
              )}

              {/* Call to Action Button (Removed scale effect) */}
              {(isDesktop || showFull) && (
                <div className="mt-4">
                  <Link href="/contact">
                    <button className="inline-flex items-center gap-2 px-6 py-3 text-lg font-semibold text-white rounded-xl shadow-lg bg-gradient-to-br from-emerald-500 via-lime-500 to-green-600 transition-all duration-500 hover:from-green-600 hover:via-emerald-500 hover:to-lime-600 hover:shadow-xl">
                      Let’s Build <FaArrowRight className="h-5 w-5" />
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>

          {/* Desktop Image */}
          {isDesktop && (
            <motion.div
              className="w-full lg:w-1/2"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
            >
              <div className="relative p-4 rounded-2xl border border-gray-200 bg-white shadow-2xl">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-2xl opacity-25"></div>
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  width={600}
                  height={600}
                  className="relative z-10 rounded-xl w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Ai;
