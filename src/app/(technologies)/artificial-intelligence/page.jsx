import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import UseCases from "@/components/technologies/use-cases";
import { ai } from "../../../../public";

import CTA from "@/components/technologies/cta";
import TechnologyServices from "@/components/technologies/services";
import {
  features,
  services,
  useCases,
} from "@/data/technologies/artificial-intelligence";
export const metadata ={
  title : "AI Capabilities",
  description : "We harness the power of artificial intelligence to create innovative solutions that automate processes, extract insights from data, and drive business growth.",
  keywords: "Radoms Digital ,technology ,artificial-intelligence",
  openGraph :{
    title : "AI Capabilities",
    description : "We harness the power of artificial intelligence to create innovative solutions that automate processes, extract insights from data, and drive business growth.",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white ">
      <BlockchainHero
        caption="ARTIFICIAL INTELLIGENCE"
        titleFirst="Intelligent Solutions for"
        titleSecond="Complex Challenges"
        description="We harness the power of artificial intelligence to create innovative solutions that automate processes, extract insights from data, and drive business growth."
        imageSrc={ai}
        imageAlt="Artificial Intelligence"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="AI Capabilities"
        description="We leverage cutting-edge artificial intelligence technologies to solve complex business challenges and create innovative solutions."
        data={features}
      />
      <UseCases
        titleFirst="AI"
        titleSecond="Use Cases"
        description="Discover how artificial intelligence is transforming industries and creating new opportunities across sectors."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="Comprehensive"
        titleSecond="AI Services"
        description="We offer end-to-end AI development services to help businesses leverage the power of distributed
                  ledger technology."
        data={services}
      />
      <CTA
        caption="contact"
        titleFirst="Ready to Harness the Power of"
        titleSecond="Artificial Intelligence"
        description="Partner with us to explore how AI can transform your business operations, enhance decision-making, and
            create new opportunities for growth and innovation."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
