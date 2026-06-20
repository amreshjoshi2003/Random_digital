import MobileHero from "@/components/services/mobile-app-dev/mobile-hero";
import ServicesSection from "@/components/services/software-dev/services-section";
import TechnologiesSection from "@/components/services/software-dev/technology-section";
import { services, toolCategories } from "@/data/service/mobile-app-dev";

export const metadata={
   title : "Mobile App Development Services",
   description : "From concept to launch, we offer comprehensive mobile app development services to bring your vision to life",
   keyWords : "Radoms Digital ,services ,mobile app developement ",
   openGraph :{
    title : "Mobile App Development Services",
    description : "From concept to launch, we offer comprehensive mobile app development services to bring your vision to life",
   }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white">
      <MobileHero />
      <ServicesSection
        caption="Our Services"
        titleFirst="Mobile App "
        titleSecond="Development Services"
        description="From concept to launch, we offer comprehensive mobile app development services to bring your vision to life."
        data={services}
      />
      <TechnologiesSection
        caption="Our Toolkit"
        titleFirst="Mobile Design &"
        titleSecond="Development Stack"
        description="Tools we use to design and build high-quality cross-platform mobile apps with great user experiences."
        data={toolCategories}
        active="uiux"
      />
    </div>
  );
};

export default page;
