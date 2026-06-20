import TransformationApproach from "@/components/services/digital-transformation/approach-section";
import TransformationHero from "@/components/services/digital-transformation/hero-section";
import ResearchCTA from "@/components/services/research/research-cta";
import ServicesSection from "@/components/services/software-dev/services-section";
import { services } from "@/data/service/digital-transformation";

export const metadata={
   title : "Comprehensive Transformation Services",
   description : "We offer end-to-end digital transformation services to help your organization thrive in the digital economy",
   keyWords :"Radoms Digital , services , digital transformation ",
   openGraph :{
    title : "Comprehensive Transformation Services",
    description : "We offer end-to-end digital transformation services to help your organization thrive in the digital economy",
   },

};

const page = () => {
  return (
    <div className="min-h-screen bg-white ">
      <TransformationHero />
      <ServicesSection
        caption="Our Services"
        titleFirst="Comprehensive"
        titleSecond="Transformation Services"
        description="We offer end-to-end digital transformation services to help your organization thrive in the digital economy."
        data={services}
      />
      <TransformationApproach />
      <ResearchCTA
        titleFirst="Ready to"
        titleSecond="Transform Your Business?"
        description="Start your digital transformation journey today and position your organization for success in the digital economy. Our team of experts is ready to guide you every step of the way."
        btn="Download Case Studies"
        btnUrl="#"
      />
    </div>
  );
};

export default page;
