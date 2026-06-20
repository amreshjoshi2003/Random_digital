import CaseStudiesSection from "@/components/services/software-dev/case-studies-section";
import HeroSection from "@/components/services/software-dev/hero-section";
import MethodologySection from "@/components/services/software-dev/methodlogies-section";
import ServicesSection from "@/components/services/software-dev/services-section";
import TechnologiesSection from "@/components/services/software-dev/technology-section";
import { services, technologies } from "@/data/service/software-dev";
export const metadata ={
  title : "Comprehensive Software Development Services",
  description : "We offer end-to-end software development services tailored to your unique business requirements",
  keyWords : "Radoms Digital ,services ,software Developement",
  openGraph: {
    title : "Comprehensive Software Development Services",
    description : "We offer end-to-end software development services tailored to your unique business requirements",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-primary text-white">
      <HeroSection />
      <ServicesSection
        caption="Our Services"
        titleFirst="Comprehensive Software"
        titleSecond="Development Services"
        description="We offer end-to-end software development services tailored to your unique business requirements."
        data={services}
      />
      <TechnologiesSection
        caption="Tech Stack"
        titleFirst="Cutting-Edge"
        titleSecond="Technologies"
        description="We leverage the latest technologies to build robust, scalable, and future-proof software solutions."
        data={technologies}
        active="frontend"
      />
      <MethodologySection />
      <CaseStudiesSection />
    </div>
  );
};

export default page;
