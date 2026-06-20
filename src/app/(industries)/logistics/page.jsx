import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { logisticsContent } from "@/data/industries/logistics";
export const metadata={
  title: "Streamlining Logistics Through Smart Technology",
  description: "We empower logistics businesses with end-to-end digital solutions to optimize delivery, inventory, and fleet operations.From real-time tracking to smart inventory systems, we build logistics platforms that drive speed and transparency.",
  keyWords: "Radoms Digital ,industry ,logistics",
  openGraph: {
    title: "Streamlining Logistics Through Smart Technology",
    description: "We empower logistics businesses with end-to-end digital solutions to optimize delivery, inventory, and fleet operations.From real-time tracking to smart inventory systems, we build logistics platforms that drive speed and transparency.",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <IndustryHero content={logisticsContent.hero} theme="blue" />
      <IndustrySolutions content={logisticsContent.benefits} theme="blue" />
      <IndustryBenefits content={logisticsContent.solutions} theme="blue" />
    </div>
  );
};

export default page;
