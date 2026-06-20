import CTA from "@/components/technologies/cta";
import BlockchainFeatures from "@/components/technologies/features";
import BlockchainHero from "@/components/technologies/hero-section";
import TechnologyServices from "@/components/technologies/services";
import UseCases from "@/components/technologies/use-cases";
import {
  features,
  services,
  useCases,
} from "@/data/technologies/cloud-computing";
import { cloudComputing } from "../../../../public";

export const metadata ={
  title : "Scalable, Secure, and Efficient Cloud Solutions",
  description : "We provide cutting-edge cloud computing services to help businesses scale and optimize their operations with seamless cloud integration.",
  keywords :"Radoms Digital ,technology ,cloud-computing",
  openGraph : {
    title : "Scalable, Secure, and Efficient Cloud Solutions",
    description : "We provide cutting-edge cloud computing services to help businesses scale and optimize their operations with seamless cloud integration.",
  }
}

const page = () => {
  return (
    <div className="min-h-screen bg-white text-white">
      <BlockchainHero
        caption="CLOUD COMPUTING TECHNOLOGY"
        titleFirst="Scalable, Secure, and"
        titleSecond="Efficient Cloud Solutions"
        description="We provide cutting-edge cloud computing services to help businesses scale and optimize their operations with seamless cloud integration."
        imageSrc={cloudComputing}
        imageAlt="Cloud Computing"
      />
      <BlockchainFeatures
        titleFirst="Key"
        titleSecond="Cloud Computing Features"
        description="Explore the core features of cloud computing that enhance operational efficiency, scalability, and security."
        data={features}
      />
      <UseCases
        titleFirst="Cloud Computing"
        titleSecond="Use Cases"
        description="See how cloud computing is transforming industries by providing scalable infrastructure, reliable hosting, and real-time analytics."
        data={useCases}
      />
      <TechnologyServices
        caption="Our services"
        titleFirst="End-to-End"
        titleSecond="Cloud Computing Services"
        description="We offer comprehensive cloud computing services from infrastructure setup to data management, security, and automation."
        data={services}
      />
      <CTA
        caption="contact"
        titleFirst="Transform Your Business with"
        titleSecond="Cloud Computing"
        description="Get in touch to explore how our cloud computing solutions can enhance your business agility, efficiency, and scalability."
        btn="View Projects"
        btnUrl="/portfolio"
      />
    </div>
  );
};

export default page;
