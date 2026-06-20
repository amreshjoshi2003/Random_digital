import { IndustriesSection } from "@/components/services/industries-section";
import ResearchHero from "@/components/services/research/hero-section";
import InnovationProcess from "@/components/services/research/innovation-process";
import ResearchCTA from "@/components/services/research/research-cta";
import { technologies } from "@/data/service/research";
export const metadata={
  title :"Emerging Technologies",
  description : "We're at the forefront of exploring and implementing these cutting-edge technologies to solve tomorrow's challenges",
  keyWords : "Radoms Digital ,services ,reserch-innovation",
  openGraph: {
    title :"Emerging Technologies",
  description : "We're at the forefront of exploring and implementing these cutting-edge technologies to solve tomorrow's challenges",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white ">
      <ResearchHero />
      <InnovationProcess />
      <IndustriesSection
        titleFirst="Emerging"
        titleSecond="Technologies"
        description="We're at the forefront of exploring and implementing these cutting-edge technologies to solve tomorrow's challenges."
        data={technologies}
      />
      <ResearchCTA
        titleFirst="Partner With Us for"
        titleSecond="Innovation"
        description="Join our research initiatives and innovation programs to stay ahead
            of the curve and transform your business with cutting-edge
            technology solutions."
        btn="Explore Research Papers"
        btnUrl="#"
      />
    </div>
  );
};

export default page;
