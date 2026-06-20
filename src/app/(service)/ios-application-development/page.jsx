import HeroSection from "@/components/services/hero-section";
import { IndustriesSection } from "@/components/services/industries-section";
import ProcessSection from "@/components/services/process-section";
import TechStackSection from "@/components/services/tech-stack";
import WhyChooseUsSection from "@/components/services/why-choose-us-section";
import {
  industries,
  iosData,
  processSteps,
  techCategories,
} from "@/data/service/ios-app-dev";

export const metadata = {
  title: "Premium iOS App Development for Forward-Thinking Businesses  ",
  description: "We craft elegant, high-performance iOS applications that deliver exceptional user experiences and drive business growth",
  keywords: "Radoms Digital, services, iOS Development, ios-application-development",
  metadataBase: new URL('https://www.radomsdigital.com'),
  openGraph: {
    title: "Premium iOS App Development for Forward-Thinking Businesses",
    description: "We craft elegant, high-performance iOS applications that deliver exceptional user experiences and drive business growth",
    url: "https://www.radomsdigital.com/ios-application-development"
  }
};


const page = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <HeroSection
        captions="iOS Development Experts"
        title="Premium iOS App Development for Forward-Thinking Businesses   "
        description="We craft elegant, high-performance iOS applications that deliver exceptional user experiences and drive business growth."
        data={iosData}
      />
      <IndustriesSection
        titleFirst="iOS Apps for"
        titleSecond="Every Industry"
        description="We develop premium iOS applications tailored to the specific requirements of various industries."
        data={industries}
      />
      <TechStackSection
        titleFirst="Our"
        titleSecond="Tech Stack"
        desciption="We leverage Apple's latest technologies and best practices to build exceptional iOS applications."
        data={techCategories}
      />
      <ProcessSection
        titleFirst="Our iOS App"
        titleSecond="Development Process"
        description="A structured approach to deliver high-quality iOS applications on time and within budget."
        data={processSteps}
      />
      <WhyChooseUsSection />
    </div>
  );
};

export default page;
