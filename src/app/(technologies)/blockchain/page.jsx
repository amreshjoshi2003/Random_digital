import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import UseCases from "@/components/technologies/use-cases";
import { blockchain } from "../../../../public";

import CTA from "@/components/technologies/cta";
import TechnologyServices from "@/components/technologies/services";
import { features, services, useCases } from "@/data/technologies/blockchain";
export const metadata ={
  title : "Blockchain technology",
  description : "We leverage blockchain technology to create secure, transparent, and efficient solutions that transform industries and redefine trust in the digital world.",
  keywords : "Radoms Digital ,technology ,blockchain",
  openGraph: {
    title : "Blockchain technology",
  description : "We leverage blockchain technology to create secure, transparent, and efficient solutions that transform industries and redefine trust in the digital world.",
  }
}

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="BLOCKCHAIN TECHNOLOGY"
        titleFirst="Decentralized Solutions for the"
        titleSecond="Digital Economy"
        description="We leverage blockchain technology to create secure, transparent, and efficient solutions that transform
              industries and redefine trust in the digital world."
        imageSrc={blockchain}
        imageAlt="Blockchain"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="Blockchain Features"
        description="  We offer comprehensive blockchain development services to help
            businesses leverage the power of distributed ledger technology."
        data={features}
      />
      <UseCases
        titleFirst="Blockchain"
        titleSecond="Use Cases"
        description="Discover how blockchain technology is transforming industries and
            creating new opportunities across sectors."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="Comprehensive"
        titleSecond="Blockchain Services"
        description="We offer end-to-end blockchain development services to help businesses leverage the power of distributed
            ledger technology."
        data={services}
      />
      <CTA
        caption="contact"
        titleFirst="Ready to Leverage"
        titleSecond="Blockchain Technology"
        description="Partner with us to explore how blockchain can transform your business operations, enhance security, and
                  create new opportunities for growth and innovation."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
