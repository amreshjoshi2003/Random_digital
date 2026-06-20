import CTA from "@/components/technologies/cta";
import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import TechnologyServices from "@/components/technologies/services";
import UseCases from "@/components/technologies/use-cases";
import {
  features,
  services,
  useCases,
} from "@/data/technologies/nft-development";
import { nft } from "../../../../public";

export const metadata ={
  title : "Unlock Unique Digital Ownership with NFT Technology",
  description : "We help brands and creators develop secure, scalable, and engaging NFT platforms and experiences that redefine digital ownership.Build NFT ecosystems with rich features including token creation, minting, smart contract integration, and marketplace development",
  keywords : "Radoms Digital ,technology ,nft-developement",
  openGraph: {
    title : "Unlock Unique Digital Ownership with NFT Technology",
    description : "We help brands and creators develop secure, scalable, and engaging NFT platforms and experiences that redefine digital ownership.Build NFT ecosystems with rich features including token creation, minting, smart contract integration, and marketplace development",
  }
};

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="NFT DEVELOPMENT"
        titleFirst="Unlock Unique Digital Ownership with"
        titleSecond="NFT Technology"
        description="We help brands and creators develop secure, scalable, and engaging NFT platforms and experiences that redefine digital ownership. "
        imageSrc={nft}
        imageAlt="NFT Technology"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="NFT Features"
        description="Build NFT ecosystems with rich features including token creation, minting, smart contract integration, and marketplace development."
        data={features}
      />
      <UseCases
        titleFirst="NFT"
        titleSecond="Use Cases"
        description="Discover how NFTs are revolutionizing art, gaming, collectibles, and identity management."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="Complete"
        titleSecond="NFT Development Services"
        description="From smart contract development to marketplace deployment, we offer full-cycle NFT services for creators and businesses."
        data={services}
      />
      <CTA
        caption="Connect"
        titleFirst="Build Your NFT Project with"
        titleSecond="Trusted Experts"
        description="Let's create an NFT solution that brings your digital assets to life with innovation and security."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
