import {
  FaCube,
  FaPaintBrush,
  FaShoppingCart,
  FaLock,
  FaWallet,
  FaCogs,
} from "react-icons/fa";

export const features = [
  {
    icon: <FaCube className="h-8 w-8" />,
    title: "NFT Minting",
    description:
      "Create and deploy unique non-fungible tokens using robust minting protocols.",
  },
  {
    icon: <FaLock className="h-8 w-8" />,
    title: "Smart Contracts",
    description:
      "Automate ownership, royalties, and transfers using secure smart contracts.",
  },
  {
    icon: <FaShoppingCart className="h-8 w-8" />,
    title: "Marketplace Integration",
    description:
      "Develop custom or third-party NFT marketplaces to buy, sell, and trade NFTs.",
  },
  {
    icon: <FaWallet className="h-8 w-8" />,
    title: "Wallet Integration",
    description:
      "Integrate popular crypto wallets for seamless NFT interaction and transactions.",
  },
];

export const useCases = [
  {
    icon: <FaPaintBrush className="h-6 w-6" />,
    title: "Digital Art",
    description:
      "Empower artists to monetize their work through blockchain-backed ownership.",
  },
  {
    icon: <FaCube className="h-6 w-6" />,
    title: "Gaming Assets",
    description:
      "Enable in-game assets as NFTs for player ownership and interoperable gaming.",
  },
  {
    icon: <FaCogs className="h-6 w-6" />,
    title: "Tokenized Utilities",
    description:
      "Create NFTs with access-based privileges for memberships, events, and services.",
  },
];

export const services = [
  {
    icon: <FaCube className="h-10 w-10" />,
    title: "NFT Platform Development",
    description:
      "End-to-end development of custom NFT platforms with advanced user features.",
    features: [
      "NFT Minting and Listing",
      "Smart Contract Integration",
      "User Dashboards",
      "Wallet and Payment Integration",
    ],
  },
  {
    icon: <FaCogs className="h-10 w-10" />,
    title: "Custom Smart Contracts",
    description:
      "Secure, scalable, and reusable smart contracts tailored for your NFT ecosystem.",
    features: [
      "ERC-721 & ERC-1155 Contracts",
      "Royalty Management",
      "Access Control Logic",
      "Audit-ready Codebase",
    ],
  },
  {
    icon: <FaShoppingCart className="h-10 w-10" />,
    title: "NFT Marketplace Development",
    description:
      "Create your own NFT marketplace with custom branding, filters, and payments.",
    features: [
      "Buy/Sell/Auction Functionalities",
      "Wallet Integration",
      "Creator Tools",
      "Analytics and User Insights",
    ],
  },
];
