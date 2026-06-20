import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import UseCases from "@/components/technologies/use-cases";
import { arvr } from "../../../../public";

import CTA from "@/components/technologies/cta";
import TechnologyServices from "@/components/technologies/services";
import { features, services, useCases } from "@/data/technologies/ar-and-vr";

export const metadata={
  title : "AR/VR Capabilities",
  description : "We harness Augmented and Virtual Reality to build engaging experiences that redefine how users interact with digital content",
  keywords: "Radoms Digital , technology , ar-and-vr",
  openGraph: {
    title : "AR/VR Capabilities",
    description : "We harness Augmented and Virtual Reality to build engaging experiences that redefine how users interact with digital content",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="AR & VR TECHNOLOGY"
        titleFirst="Immersive Experiences for"
        titleSecond="Next-Gen Interaction"
        description="We harness Augmented and Virtual Reality to build engaging experiences that redefine how users interact with digital content."
        imageSrc={arvr}
        imageAlt="Augmented and Virtual Reality"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="AR/VR Capabilities"
        description="Explore the possibilities of immersive technologies that blend real and virtual worlds for a new dimension of interaction."
        data={features}
      />
      <UseCases
        titleFirst="AR/VR"
        titleSecond="Use Cases"
        description="See how AR and VR are revolutionizing industries, enhancing training, entertainment, and customer engagement."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="End-to-End"
        titleSecond="AR/VR Services"
        description="We deliver full-cycle development of AR/VR solutions, helping you unlock immersive and interactive experiences."
        data={services}
      />
      <CTA
        caption="contact"
        titleFirst="Step Into the Future with"
        titleSecond="Augmented & Virtual Reality"
        description="Let's collaborate to build immersive AR/VR experiences that engage users, elevate storytelling, and reshape the way we interact with the digital world."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
