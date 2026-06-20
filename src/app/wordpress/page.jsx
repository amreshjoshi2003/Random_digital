import WhyChoose from "@/components/wordpress/WhyChoose";
import HeroSection from "../../components/wordpress/HeroSection";
import Services from "../../components/wordpress/Services";
import DevelopmentProcess from "@/components/wordpress/DevelopmentProcess";
import AdvancedPricingSection from "../../components/wordpress/AdvancedPricingSection";

function HomePage() {
  return (
    <>
      <HeroSection />
      <Services/>
      <WhyChoose/>
      <AdvancedPricingSection/>
      <DevelopmentProcess/>
      
    </>
  );
}

export default HomePage;
