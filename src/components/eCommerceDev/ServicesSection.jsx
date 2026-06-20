"use client";

import {
  Code,
  Zap,
  ShoppingCart,
  Workflow,
  Smartphone,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";

const services = [
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Enterprise-grade solutions built from scratch to meet your unique requirements and scale with explosive growth.",
    features: [
      "React/Next.js Mastery",
      "Node.js/Python Backend",
      "Custom APIs",
      "Scalable Architecture",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Shopify Custom App Development",
    description:
      "Build powerful custom Shopify apps and integrations that automate workflows and unlock new revenue streams.",
    features: [
      "Custom Shopify Apps",
      "Private Apps",
      "Public App Store",
      "Shopify Plus Solutions",
    ],
  },
  {
    icon: Workflow,
    title: "Magento & Hyva Theme Development",
    description:
      "Specialized Magento development with Hyva theme expertise for lightning-fast, conversion-optimized storefronts.",
    features: [
      "Hyva Theme Customization",
      "Magento 2 Development",
      "Performance Optimization",
      "PWA Solutions",
    ],
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "We transform slow websites into high-performing conversion machines using advanced optimization techniques that drive results.",
    features: [
      "Site Speed Audit",
      "Core Web Vitals",
      "CDN Setup",
      "Image Optimization",
    ],
  },
  {
    icon: Smartphone,
    title: "Headless Commerce",
    description:
      "Future-proof your business with headless architecture for ultimate flexibility and omnichannel excellence.",
    features: [
      "JAMstack Solutions",
      "API-First Design",
      "Multi-channel Ready",
      "Progressive Web Apps",
    ],
  },
  {
    icon: Workflow,
    title: "Integration & Automation",
    description:
      "Seamlessly connect your tech stack and automate complex workflows for maximum operational efficiency.",
    features: ["Third-party APIs", "Webhook Setup", "Data Sync", "Process Automation"],
  },
];

const ServicesSection = () => {
  const router = useRouter();

  return (
    <section
      id="services"
      className="relative z-0 py-18 lg:py-32 bg-gradient-to-br from-[#fcfbff] via-[#f6f6fc] to-[#e8e8f5] text-gray-900"
    >
      {/* Gradient glow background effect */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 top-0 w-[600px] h-[600px] -translate-x-1/2 bg-gradient-to-br from-red-400 via-orange-300 to-yellow-300 opacity-10 blur-3xl rounded-full"></div>
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold text-orange-500 tracking-wide">
            <Code className="inline-block h-4 w-4 mr-2" />
            Premium Services
          </div>

          <h2 className="text-4xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Elite eCommerce
            <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Development Services
            </span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-gray-700">
            Transform your business with advanced, scalable, and conversion-optimized solutions built for growth.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-10 transition-opacity" />

              <div className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-red-500 via-orange-500 to-yellow-400 text-white shadow-md group-hover:rotate-3 transition-transform duration-300">
                    <service.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-800 text-base leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => router.push("/contact")}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white transition-all duration-300 transform hover:scale-105 hover:brightness-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-400"
                >
                  Get Custom Quote
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
