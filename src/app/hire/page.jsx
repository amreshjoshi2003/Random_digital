import HireHero from "@/components/hire/HireHero";
import WhyHireDevelopers from "@/components/hire/WhyHireDevelopers";
import HireDevelopersSection from "@/components/hire/HireDevelopersSection";
import HiringProcess from "@/components/hire/HiringProcess";
import FinalCTA from "@/components/hire/FinalCTA";
export default function HirePage() {
  return (
    <>
      <HireHero/>
      <WhyHireDevelopers/>
      <HireDevelopersSection/>
      <HiringProcess/>
      < FinalCTA/>
    </>
  );
}