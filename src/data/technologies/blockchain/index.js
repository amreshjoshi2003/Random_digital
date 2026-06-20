import {
  FaCode,
  FaDatabase,
  FaShieldAlt,
  FaBuilding,
  FaLandmark,
  FaShoppingBag,
} from "react-icons/fa";
import { IoLayers } from "react-icons/io5";
import { FiFileText } from "react-icons/fi";
import { HiRefresh } from "react-icons/hi";

export const features = [
  {
    icon: <FaCode className="h-8 w-8" />,
    title: "Smart Contract Development",
    description:
      "Custom smart contract development for automated, trustless execution of agreements and business logic.",
  },
  {
    icon: <FaDatabase className="h-8 w-8" />,
    title: "Decentralized Applications",
    description:
      "End-to-end development of decentralized applications (dApps) for various use cases.",
  },
  {
    icon: <FaShieldAlt className="h-8 w-8" />,
    title: "Security & Auditing",
    description:
      "Comprehensive security audits and testing to ensure your blockchain solutions are secure.",
  },
];

export const useCases = [
  {
    icon: <FaBuilding className="h-6 w-6" />,
    title: "Supply Chain",
    description:
      "Track products from origin to consumer with immutable records, ensuring authenticity and transparency.",
  },
  {
    icon: <FaLandmark className="h-6 w-6" />,
    title: "Finance & Banking",
    description:
      "Streamline financial processes, reduce fraud, and enable faster, more secure transactions.",
  },
  {
    icon: <FaShoppingBag className="h-6 w-6" />,
    title: "Retail & E-commerce",
    description:
      "Verify product authenticity, manage loyalty programs, and create new customer experiences.",
  },
];

export const services = [
  {
    icon: <FaCode className="h-10 w-10" />,
    title: "Smart Contract Development",
    description:
      "Custom smart contract development for automated, trustless execution of agreements and business logic.",
    features: [
      "Solidity Development",
      "Contract Auditing",
      "Gas Optimization",
      "Contract Testing",
    ],
  },
  {
    icon: <FaDatabase className="h-10 w-10" />,
    title: "Blockchain Applications",
    description:
      "End-to-end development of decentralized applications (dApps) for various use cases.",
    features: [
      "Web3 Integration",
      "dApp Development",
      "Wallet Integration",
      "Token Implementation",
    ],
  },
  {
    icon: <FaShieldAlt className="h-10 w-10" />,
    title: "Security & Auditing",
    description:
      "Comprehensive security audits and testing to ensure your blockchain solutions are secure.",
    features: [
      "Vulnerability Assessment",
      "Penetration Testing",
      "Code Review",
      "Security Best Practices",
    ],
  },
  {
    icon: <IoLayers className="h-10 w-10" />,
    title: "Enterprise Blockchain",
    description:
      "Private and consortium blockchain solutions tailored for enterprise needs and use cases.",
    features: ["Hyperledger", "Quorum", "R3 Corda", "Enterprise Ethereum"],
  },
  {
    icon: <FiFileText className="h-10 w-10" />,
    title: "Tokenization",
    description:
      "Asset tokenization solutions that bring real-world assets onto the blockchain.",
    features: [
      "Token Design",
      "Token Economics",
      "NFT Development",
      "Security Tokens",
    ],
  },
  {
    icon: <HiRefresh className="h-10 w-10" />,
    title: "Blockchain Consulting",
    description:
      "Strategic guidance on blockchain adoption, use cases, and implementation strategies.",
    features: [
      "Technology Assessment",
      "Feasibility Studies",
      "Blockchain Strategy",
      "Implementation Roadmap",
    ],
  },
];
