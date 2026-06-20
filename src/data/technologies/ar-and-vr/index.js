import {
  FaRegEye,
  FaChalkboardTeacher,
  FaGamepad,
  FaTools,
  FaBookReader,
  FaCube,
  FaUsersCog,
  FaWrench,
  FaHeadset,
  FaChartLine,
  FaGlasses,
} from "react-icons/fa";
import {
  MdOutlineHealthAndSafety,
  MdOutlineShoppingCart,
} from "react-icons/md";

export const features = [
  {
    icon: <FaGlasses className="h-8 w-8" />,
    title: "Immersive 3D Environments",
    description:
      "Design and develop interactive 3D environments that simulate real-world or fantasy settings.",
  },
  {
    icon: <FaRegEye className="h-8 w-8" />,
    title: "Augmented Overlays",
    description:
      "Integrate digital information into real-world views through AR to enrich user perception and interaction.",
  },
  {
    icon: <FaChalkboardTeacher className="h-8 w-8" />,
    title: "Virtual Training Simulations",
    description:
      "Build VR-based training systems for industries like healthcare, aviation, and manufacturing.",
  },
];

export const useCases = [
  {
    icon: <FaGamepad className="h-6 w-6" />,
    title: "Gaming & Entertainment",
    description:
      "Deliver deeply engaging gameplay and storytelling through immersive VR experiences.",
  },
  {
    icon: <MdOutlineHealthAndSafety className="h-6 w-6" />,
    title: "Healthcare",
    description:
      "Enhance surgical training, therapy sessions, and patient education using AR/VR tools.",
  },
  {
    icon: <MdOutlineShoppingCart className="h-6 w-6" />,
    title: "Retail & E-commerce",
    description:
      "Enable virtual try-ons, interactive product demos, and enhanced in-store experiences.",
  },
  {
    icon: <FaTools className="h-6 w-6" />,
    title: "Manufacturing",
    description:
      "Use VR for prototyping and AR for equipment maintenance and real-time monitoring.",
  },
  {
    icon: <FaBookReader className="h-6 w-6" />,
    title: "Education",
    description:
      "Create interactive learning environments for subjects like history, science, and engineering.",
  },
];

export const services = [
  {
    icon: <FaCube className="h-10 w-10" />,
    title: "3D Content Development",
    description:
      "Create photorealistic and interactive 3D assets tailored for immersive AR and VR environments.",
    features: [
      "3D Modeling & Texturing",
      "Real-Time Rendering",
      "Animation Integration",
      "Asset Optimization",
    ],
  },
  {
    icon: <FaUsersCog className="h-10 w-10" />,
    title: "Custom AR/VR Applications",
    description:
      "Build fully customized AR/VR experiences from concept to deployment across platforms.",
    features: [
      "Cross-Platform Compatibility",
      "Custom UI/UX for Immersive Apps",
      "Mobile & Headset Deployment",
      "Cloud Integration",
    ],
  },
  {
    icon: <FaWrench className="h-10 w-10" />,
    title: "AR/VR System Integration",
    description:
      "Integrate AR/VR solutions into your current infrastructure for real-time data and control.",
    features: [
      "ERP/CRM Integration",
      "IoT Compatibility",
      "Real-Time Sync",
      "Hardware Optimization",
    ],
  },
  {
    icon: <FaHeadset className="h-10 w-10" />,
    title: "Immersive Training Solutions",
    description:
      "Develop VR-powered training platforms that simulate real-life scenarios for safe and repeatable learning.",
    features: [
      "Industry-Specific Simulations",
      "Progress Tracking",
      "Gamified Training Modules",
      "Multi-User Environments",
    ],
  },
  {
    icon: <FaChartLine className="h-10 w-10" />,
    title: "Consulting & Prototyping",
    description:
      "From ideation to proof of concept, we guide your AR/VR journey with expert consulting.",
    features: [
      "Feasibility Studies",
      "MVP Development",
      "Rapid Prototyping",
      "Technology Stack Selection",
    ],
  },
];
