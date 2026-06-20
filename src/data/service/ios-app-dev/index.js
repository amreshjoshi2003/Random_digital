import { LuZap } from "react-icons/lu";
import { MdOutlineSmartphone } from "react-icons/md";
import {
  FaSearch,
  FaPalette,
  FaCode,
  FaCheckCircle,
  FaCloudUploadAlt,
  FaHeadphones,
  FaShoppingBag,
  FaBookOpen,
  FaPlane,
  FaHeart,
  FaUtensils,
} from "react-icons/fa";

export const iosData = [
  {
    icon: <MdOutlineSmartphone className="h-8 w-8 text-orange-500" />,
    title: "Native iOS Apps",
    description: "Built with Swift for optimal performance and user experience",
  },
  {
    icon: <FaCode className="h-8 w-8 text-orange-500" />,
    title: "Modern Tech Stack",
    description: "Swift, SwiftUI, UIKit & Apple's latest frameworks",
  },
  {
    icon: <LuZap className="h-8 w-8 text-orange-500" />,
    title: "App Store Ready",
    description: "Optimized for quick App Store approval and visibility",
  },
];

export const techCategories = [
  {
    title: "Languages",
    items: ["Swift", "Objective-C"],
  },
  {
    title: "Frameworks",
    items: ["SwiftUI", "UIKit", "Core Data", "ARKit"],
  },
  {
    title: "Tools",
    items: ["Xcode", "TestFlight", "CocoaPods", "Swift Package Manager"],
  },
  {
    title: "Design",
    items: ["Human Interface Guidelines", "Figma", "Sketch"],
  },
];

export const processSteps = [
  {
    icon: <FaSearch className="h-8 w-8" />,
    title: "Discovery & Planning",
    description: "We analyze your requirements and create a detailed roadmap.",
  },
  {
    icon: <FaPalette className="h-8 w-8" />,
    title: "UI/UX Design",
    description:
      "Creating intuitive interfaces following Apple's Human Interface Guidelines.",
  },
  {
    icon: <FaCode className="h-8 w-8" />,
    title: "iOS Development",
    description: "Building your app with Swift and Apple's latest frameworks.",
  },
  {
    icon: <FaCheckCircle className="h-8 w-8" />,
    title: "Testing & QA",
    description: "Rigorous testing across all iOS devices and versions.",
  },
  {
    icon: <FaCloudUploadAlt className="h-8 w-8" />,
    title: "App Store Submission",
    description: "Optimizing and publishing your app to the Apple App Store.",
  },
  {
    icon: <FaHeadphones className="h-8 w-8" />,
    title: "Post-Launch Support",
    description: "Ongoing maintenance and updates for iOS version changes.",
  },
];

export const industries = [
  {
    name: "E-commerce",
    icon: <FaShoppingBag className="h-10 w-10" />,
    description:
      "Shopping apps with seamless checkout and inventory management",
  },
  {
    name: "Education (EdTech)",
    icon: <FaBookOpen className="h-10 w-10" />,
    description: "Interactive learning platforms and educational tools",
  },
  {
    name: "Travel & Tourism",
    icon: <FaPlane className="h-10 w-10" />,
    description: "Travel booking and destination discovery applications",
  },
  {
    name: "Healthcare",
    icon: <FaHeart className="h-10 w-10" />,
    description: "Patient management and healthcare service apps",
  },
  {
    name: "Food Delivery",
    icon: <FaUtensils className="h-10 w-10" />,
    description: "Restaurant ordering and food delivery platforms",
  },
];
