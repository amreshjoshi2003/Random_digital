import {
  FaGlobe,
  FaUsers,
  FaChalkboardTeacher,
  FaGamepad,
  FaStore,
  FaGlasses,
} from "react-icons/fa";
import { MdOutlineArchitecture } from "react-icons/md";

export const features = [
  {
    icon: <FaGlobe className="h-8 w-8" />,
    title: "Persistent Virtual Worlds",
    description:
      "Create always-online, scalable virtual spaces that evolve with user interactions.",
  },
  {
    icon: <FaUsers className="h-8 w-8" />,
    title: "Avatar Systems",
    description:
      "Enable users to build and customize digital avatars for immersive identity representation.",
  },
  {
    icon: <FaGlasses className="h-8 w-8" />,
    title: "3D Interaction",
    description:
      "Develop intuitive 3D interfaces and environments with spatial sound and gesture controls.",
  },
];

export const useCases = [
  {
    icon: <FaGamepad className="h-6 w-6" />,
    title: "Gaming & Entertainment",
    description:
      "Build immersive multiplayer games and live entertainment experiences in the metaverse.",
  },
  {
    icon: <FaChalkboardTeacher className="h-6 w-6" />,
    title: "Education",
    description:
      "Create virtual campuses for interactive and global education without physical limits.",
  },
  {
    icon: <FaStore className="h-6 w-6" />,
    title: "Retail & Commerce",
    description:
      "Launch virtual storefronts and marketplaces where users can shop as avatars.",
  },
];

export const services = [
  {
    icon: <FaGlobe className="h-10 w-10" />,
    title: "Metaverse Platform Development",
    description:
      "Full-stack development of scalable, decentralized metaverse platforms.",
    features: [
      "Virtual Land Systems",
      "Real-time 3D Engine Integration",
      "Cross-platform Access",
      "Security & Identity Layers",
    ],
  },
  {
    icon: <FaUsers className="h-10 w-10" />,
    title: "Avatar & Asset Creation",
    description:
      "Design digital avatars, wearables, and NFT-based items for the metaverse.",
    features: [
      "Custom Avatars",
      "NFT Integration",
      "Marketplace Support",
      "Interoperable Assets",
    ],
  },
  {
    icon: <MdOutlineArchitecture className="h-10 w-10" />,
    title: "3D Space & Virtual Event Design",
    description:
      "Architect immersive virtual spaces for events, offices, learning, and entertainment.",
    features: [
      "Virtual Offices & Campuses",
      "Concert & Event Halls",
      "Immersive Learning Spaces",
      "Social Lounges",
    ],
  },
];
