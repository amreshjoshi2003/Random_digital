"use client";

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

export const androidData = [
  {
    icon: <MdOutlineSmartphone className="h-8 w-8 text-orange-500" />,
    title: "Native Android Apps",
    description: "Optimized for performance and user experience",
  },
  {
    icon: <FaCode className="h-8 w-8 text-orange-500" />,
    title: "Modern Tech Stack",
    description: "Kotlin, MVVM, Jetpack Compose & more",
  },
  {
    icon: <LuZap className="h-8 w-8 text-orange-500" />,
    title: "Fast Delivery",
    description: "Agile development with regular updates",
  },
];

export const techCategories = [
  {
    title: "Languages",
    items: ["Kotlin", "Java"],
  },
  {
    title: "Tools",
    items: ["Android Studio", "Gradle", "Git"],
  },
  {
    title: "Libraries",
    items: ["Retrofit", "Glide", "Room", "Firebase", "Jetpack"],
  },
  {
    title: "Architecture",
    items: ["MVVM", "Clean Architecture", "Repository Pattern"],
  },
];

export const processSteps = [
  {
    icon: <FaSearch className="h-8 w-8" />,
    title: "Project Discovery & Planning",
    description: "We analyze your requirements and create a detailed roadmap.",
  },
  {
    icon: <FaPalette className="h-8 w-8" />,
    title: "UI/UX Design",
    description:
      "Creating intuitive, engaging interfaces for your Android app.",
  },
  {
    icon: <FaCode className="h-8 w-8" />,
    title: "Android App Development",
    description: "Building your app with clean, maintainable code.",
  },
  {
    icon: <FaCheckCircle className="h-8 w-8" />,
    title: "Testing & QA",
    description: "Rigorous testing across devices and Android versions.",
  },
  {
    icon: <FaCloudUploadAlt className="h-8 w-8" />,
    title: "Play Store Launch",
    description: "Optimizing and publishing your app to the Google Play Store.",
  },
  {
    icon: <FaHeadphones className="h-8 w-8" />,
    title: "Post-Launch Support",
    description:
      "Ongoing maintenance and updates to keep your app running smoothly.",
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
