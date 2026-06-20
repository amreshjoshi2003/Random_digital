import DesignVision from "@/components/services/product-design-services/design-vision";
import DesignHero from "@/components/services/product-design-services/hero-section";
import IdeationProcess from "@/components/services/product-design-services/ideation-process";
import ServicesSection from "@/components/services/software-dev/services-section";
import TechnologiesSection from "@/components/services/software-dev/technology-section";
import { services } from "@/data/service/product-design-service";

import DesignTestimonials from "@/components/services/product-design-services/design-testimonial";
import { toolCategories } from "@/data/service/product-design-service";
export const metadata= {
   title : "Design Services",
   description : "From initial concept to final implementation, we offer end-to-end design services to bring your product vision to life",
   keyWords : "Radoms Digital ,services ,product design",
   openGraph:{
    title : "Design Services",
    description : "From initial concept to final implementation, we offer end-to-end design services to bring your product vision to life",
   }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white ">
      <DesignHero />
      <ServicesSection
        caption="Our Services"
        titleFirst="Comprehensive"
        titleSecond="Design Services"
        description="From initial concept to final implementation, we offer end-to-end design services to bring your product vision to life."
        data={services}
      />
      <IdeationProcess />
      <DesignVision />
      <TechnologiesSection
        caption="Our Toolkit"
        titleFirst="Design"
        titleSecond="Tools & Technologies"
        description="We leverage industry-leading tools and technologies to create exceptional digital products and experiences."
        data={toolCategories}
        active="design"
      />
      <DesignTestimonials />
    </div>
  );
};

export default page;
