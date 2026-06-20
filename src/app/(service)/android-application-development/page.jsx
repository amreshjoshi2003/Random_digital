import React from "react";
import Head from "next/head";

import HeroSection from "@/components/services/hero-section";
import { IndustriesSection } from "@/components/services/industries-section";
import ProcessSection from "@/components/services/process-section";
import TechStackSection from "@/components/services/tech-stack";
import WhyChooseUsSection from "@/components/services/why-choose-us-section-2";
import {
  androidData,
  industries,
  processSteps,
  techCategories,
} from "@/data/service/android-app-dev";

export const metadata = {
  title: "Custom Android App Development for Modern Businesses",
  description:
    "We build high-performance, scalable Android apps that elevate your brand and engage your users.",
  keywords: "Radoms Digital, services, Android Development",
  openGraph: {
    title: "Custom Android App Development for Modern Businesses",
    description:
      "We build high-performance, scalable Android apps that elevate your brand and engage your users.",
    // images: [{ url: "https://www.radomsdigital.com/images/android-og.jpg", alt: "Android app development by Radoms Digital" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const Page = () => {
  return (
    <>
      {/* Head kept for any extra meta tags that metadata API doesn't cover in your setup */}
      <Head>
        <meta name="theme-color" content="#ffffff" />
      </Head>

      <main className="min-h-screen bg-white text-gray-900">
        <HeroSection
          captions="Android Development Experts"
          title="Custom Android App Development for Modern Businesses"
          description="We build high-performance, scalable Android apps that elevate your brand and engage your users."
          data={androidData}
        />

        <IndustriesSection
          titleFirst="Apps Crafted for"
          titleSecond="Every Industry"
          description="We specialize in developing Android applications tailored to the unique needs of various industries."
          data={industries}
        />

        <TechStackSection
          titleFirst="Our"
          titleSecond="Tech Stack"
          description="We use the latest technologies and best practices to build robust, scalable Android applications."
          data={techCategories}
        />

        <ProcessSection
          titleFirst="Our App"
          titleSecond="Development Process"
          description="A structured approach to deliver high-quality Android applications on time and within budget."
          data={processSteps}
        />

        <WhyChooseUsSection />
      </main>
    </>
  );
};

export default Page;
