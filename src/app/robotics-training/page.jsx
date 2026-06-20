"use client";

import RoboticsHero from "@/components/robotics-training/RoboticsHero";
import WhyChoose from "@/components/robotics-training/WhyChoose";
import CurriculumData from "@/components/robotics-training/CurriculumData";
import RoboticsLabOverview from "@/components/robotics-training/RoboticsLabOverview";

export default function RoboticsTrainingPage() {
  return (
    <main>
      <RoboticsHero />
      <WhyChoose />
       < RoboticsLabOverview/>
      <CurriculumData />
      
    </main>
  );
}
