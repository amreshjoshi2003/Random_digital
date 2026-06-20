import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { healthcareContent } from "@/data/industries/healthcare";

export const metadata={
  title: "Transforming Healthcare with Innovative Technology",
  description: "We deliver cutting-edge digital solutions that enhance patient care, streamline operations, and improve healthcare outcomes.",
  keyWords: "Radoms Digital,industry ,healthcare",
  openGraph:{
    title: "Transforming Healthcare with Innovative Technology",
    description: "We deliver cutting-edge digital solutions that enhance patient care, streamline operations, and improve healthcare outcomes.",
  }
};
const page = () => {
  return (
    <div className="min-h-screen bg-white">
      <IndustryHero content={healthcareContent.hero} theme="blue" />
      <IndustrySolutions content={healthcareContent.benefits} theme="blue" />
      <IndustryBenefits content={healthcareContent.solutions} theme="blue" />
    </div>
  );
};

export default page;
