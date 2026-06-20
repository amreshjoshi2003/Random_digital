"use client";

import { visionPillars } from "@/data/service/product-design-service";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function DesignVision() {
  const { ref: containerRef, inView } = useInView({ triggerOnce: false });

  useEffect(() => {
    if (inView) {
      gsap.fromTo(
        ".vision-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.6,
          ease: "power3.out",
        }
      );
    }
  }, [inView]);

  const colors = [
    "bg-orange-500/10 text-orange-500 border-orange-500",
    "bg-blue-500/10 text-blue-500 border-blue-500",
    "bg-green-500/10 text-green-500 border-green-500",
    "bg-purple-500/10 text-purple-500 border-purple-500",
  ];

  return (
    <section
      ref={containerRef}
      className="py-20 bg-gradient-to-b from-[#fdfdfd] to-[#f5f5f5] dark:from-[#101010] dark:to-[#1a1a1a] relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.1),transparent_60%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Content */}
          <div className="lg:w-1/2">
            <div className="inline-block mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-12 h-1 bg-orange-500 rounded-full" />
                <h3 className="text-orange-500 font-medium uppercase tracking-wider">
                  Our Vision
                </h3>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black dark:text-white">
              Product Design{" "}
              <span className="text-orange-500">Philosophy</span>
            </h2>

            <p className="text-gray-800 dark:text-gray-300 mb-8">
              We believe that exceptional product design sits at the intersection of user needs,
              business goals, and technological possibilities.
            </p>

            <div className="space-y-6">
              {visionPillars.map((pillar, index) => (
                <motion.div
                  key={index}
                  className={`vision-card flex items-start p-3 border rounded-xl transition-all duration-300 ${colors[index % colors.length]} hover:scale-[1.02]`}
                >
                  <div className="mt-1 mr-4 p-2 bg-white dark:bg-zinc-800 rounded-full shadow-md">
                    <div className="text-xl">{pillar.icon}</div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1 text-[#0b8494] dark:text-cyan-400">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-800 dark:text-gray-400">{pillar.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Impact Panel */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl blur-xl opacity-20" />
              <div className="relative bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-black dark:text-white">
                  Our Design Impact
                </h3>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    ["85%", "Increase in user engagement"],
                    ["42%", "Reduction in onboarding time"],
                    ["3x", "Faster time-to-market"],
                    ["90%", "Client satisfaction rate"],
                  ].map(([stat, desc], i) => (
                    <div key={i} className="space-y-1">
                      <div className="text-4xl font-bold text-orange-500">{stat}</div>
                      <div className="text-sm text-gray-800 dark:text-gray-300">{desc}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-300 dark:border-zinc-700">
                  <h4 className="font-medium mb-3 text-black dark:text-white">
                    What Our Clients Say:
                  </h4>
                  <blockquote className="italic text-[#0b8494] dark:text-cyan-400">
                    &ldquo;Their design team transformed our product from functional to exceptional.
                     Users love the intuitive interface and clean aesthetics.&rdquo;
                   </blockquote>

                  <div className="mt-2 text-sm text-orange-500">
                    — Sarah Johnson, Product Director
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
