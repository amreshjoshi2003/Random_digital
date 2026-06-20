import CTA from "@/components/technologies/cta";
import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import TechnologyServices from "@/components/technologies/services";
import UseCases from "@/components/technologies/use-cases";
import {
  features,
  services,
  useCases,
} from "@/data/technologies/internet-of-things";
import { iot } from "../../../../public";

export const metadata ={
  title : "Internet of Things",
  description : "Transform the physical world into a digital ecosystem using connected sensors, devices, and analytics",
  keywords : "Radoms Digital ,technology,iot ",
  openGraph :{
    title : "Internet of Things",
  description : "Transform the physical world into a digital ecosystem using connected sensors, devices, and analytics",
  }
}

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="Internet of Things (IoT)"
        titleFirst="Connected Devices for"
        titleSecond="Smarter Environments"
        description="Transform the physical world into a digital ecosystem using connected sensors, devices, and analytics."
        imageSrc={iot}
        imageAlt="Internet of Things"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="IoT Capabilities"
        description="From hardware integration to cloud connectivity and real-time analytics, discover the power of IoT."
        data={features}
      />
      <UseCases
        titleFirst="IoT"
        titleSecond="Use Cases"
        description="Explore how IoT is transforming industries like manufacturing, security, and predictive maintenance."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="End-to-End"
        titleSecond="IoT Development"
        description="We deliver full-cycle IoT development, from edge hardware to cloud analytics and custom dashboards."
        data={services}
      />
      <CTA
        caption="Connect"
        titleFirst="Build the Future with"
        titleSecond="IoT Solutions"
        description="Let's create intelligent environments that connect devices, gather data, and deliver real-time insights."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
