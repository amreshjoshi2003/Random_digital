"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BiSolidZap } from "react-icons/bi";
import { FaCheckCircle, FaCode } from "react-icons/fa";
import { HiRefresh } from "react-icons/hi";
import { IoLayers } from "react-icons/io5";

export default function WhyChooseUsSection() {
  const reasons = [
    {
      icon: <FaCheckCircle className="h-6 w-6" />,
      title: "100% Custom Android Apps",
      description: "Tailored solutions designed specifically for your business needs.",
    },
    {
      icon: <FaCode className="h-6 w-6" />,
      title: "Experienced Team",
      description: "Skilled developers with a proven track record of successful projects.",
    },
    {
      icon: <BiSolidZap className="h-6 w-6" />,
      title: "Performance-Driven Architecture",
      description: "Apps built for speed, reliability, and exceptional user experience.",
    },
    {
      icon: <IoLayers className="h-6 w-6" />,
      title: "Seamless Integrations",
      description: "Smooth integration with APIs and third-party tools.",
    },
    {
      icon: <HiRefresh className="h-6 w-6" />,
      title: "Post-Launch Support",
      description: "Ongoing maintenance and updates to keep your app running smoothly.",
    },
  ];

  return (
    <>
      <section className="py-20 bg-gradient-to-b from-[#FCFEFF] to-[#F5F5F5] relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(249,115,22,0.1),transparent_60%)]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="lg:w-1/2"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-black">
                Why Choose Us for{" "}
                <span className="text-orange-500">Android Development</span>
              </h2>

              <div className="space-y-4">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <motion.div
                      className="mt-1 mr-4 p-2 rounded-lg bg-[#0b8494] text-white"
                      whileHover={{
                        scale: 1.1,
                        backgroundColor: "rgba(249, 115, 22, 0.3)",
                      }}
                    >
                      {reason.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-lg font-bold mb-1 text-orange-500">
                        {reason.title}
                      </h3>
                      <p className="text-gray-800">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Code Panel */}
            <motion.div
              className="lg:w-1/2 hidden md:block"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl blur-xl opacity-50 animate-pulse" />
                <div className="relative bg-black/80 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
                  <div className="p-1">
                    <div className="flex gap-1.5 px-3 py-2 bg-black/60 rounded-t-lg">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <div className="p-4">
                      <pre className="text-xs sm:text-sm text-white/90 font-mono">
                        <code>
                          <div className="text-green-400">
                            {`// Modern Android Development`}
                          </div>
                          <div className="text-blue-400">
                            class{" "}
                            <span className="text-yellow-300">MainActivity</span>{" "}
                            : AppCompatActivity() {"{"}
                          </div>
                          <div className="pl-4">
                            <div className="text-purple-400">
                              override <span className="text-blue-400">fun</span>{" "}
                              <span className="text-yellow-300">onCreate</span>(
                              savedInstanceState: Bundle?) {"{"}
                            </div>
                            <div className="pl-4">
                              <div>super.onCreate(savedInstanceState)</div>
                              <div>setContentView(R.layout.activity_main)</div>
                              <div className="text-green-400">
                                {`// Initialize UI components`}
                              </div>
                              <div>setupUI()</div>
                            </div>
                            <div className="pl-4">{"}"}</div>
                            <div className="mt-2 text-blue-400">
                              private <span className="text-blue-400">fun</span>{" "}
                              <span className="text-yellow-300">setupUI</span>(){" "}
                              {"{"}
                            </div>
                            <div className="pl-4">
                              <div>{`// Modern Android implementation`}</div>
                              <div>{`// with Kotlin and Jetpack`}</div>
                            </div>
                            <div className="pl-4">{"}"}</div>
                          </div>
                          <div>{"}"}</div>
                        </code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ✅ Compact Button on Mobile */}
      <Link href="/contact">
        <motion.button
          className="fixed bottom-4 left-4 z-50 text-white rounded-full shadow-xl backdrop-blur-md transition-all duration-300 
            px-3 py-1.5 text-[10px] sm:px-6 sm:py-3 sm:text-base 
            bg-green-600 hover:bg-green-700"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          🚀 Let&apos;s Build Your App
        </motion.button>
      </Link>
    </>
  );
}
