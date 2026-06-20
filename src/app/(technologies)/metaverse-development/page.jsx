import CTA from "@/components/technologies/cta";
import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import TechnologyServices from "@/components/technologies/services";
import UseCases from "@/components/technologies/use-cases";
import {
  features,
  services,
  useCases,
} from "@/data/technologies/metaverse-development";
import { metaverse } from "../../../../public";

export const metadata ={
  title : "Metaverse Technology",
  description : "We create interconnected 3D virtual worlds where users socialize, work, shop, and explore with complete digital freedom.",
  keywords :"Radoms Digital ,technology ,metaverse-developement",
  openGraph :{
    title : "Metaverse Technology",
    description : "We create interconnected 3D virtual worlds where users socialize, work, shop, and explore with complete digital freedom.",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="METAVERSE DEVELOPMENT"
        titleFirst="Next-Gen Virtual"
        titleSecond="Worlds & Experiences"
        description="We create interconnected 3D virtual worlds where users socialize, work, shop, and explore with complete digital freedom."
        imageSrc={metaverse}
        imageAlt="Metaverse Illustration"
      />
      <BlockchainFeatures
        titleFirst="Metaverse"
        titleSecond="Capabilities"
        description="Explore the core components that power virtual identities, environments, and decentralized ownership in the metaverse."
        data={features}
      />
      <UseCases
        titleFirst="Metaverse"
        titleSecond="Use Cases"
        description="Discover how businesses and communities are using the metaverse for learning, gaming, commerce, and more."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="Build Your"
        titleSecond="Metaverse Vision"
        description="We offer end-to-end metaverse solutions—from world design to blockchain integration and avatar creation."
        data={services}
      />
      <CTA
        caption="Connect"
        titleFirst="Enter the Future with"
        titleSecond="Metaverse Development"
        description="Partner with us to create immersive digital worlds that empower interaction, creativity, and decentralized living."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
