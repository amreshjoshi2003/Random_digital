import { FaCode, FaShieldAlt } from "react-icons/fa";
import { IoLayers } from "react-icons/io5";
import { HiRefresh } from "react-icons/hi";
import { FiSmartphone } from "react-icons/fi";
import { BiSolidZap } from "react-icons/bi";

export const services = [
  {
    icon: <FiSmartphone className="h-10 w-10" />,
    title: "Native Android Development",
    description:
      "We build high-performance native Android applications using Kotlin and Java that leverage the full power of the platform.",
    features: [
      "Material Design",
      "Jetpack Components",
      "Kotlin Coroutines",
      "Room Database",
    ],
  },
  {
    icon: <FaCode className="h-10 w-10" />,
    title: "Cross-Platform Development",
    description:
      "Create cost-effective apps that run on multiple platforms with a single codebase.",
    features: ["React Native", "Flutter", "Xamarin", "Code Reusability"],
  },
  {
    icon: <IoLayers className="h-10 w-10" />,
    title: "UI/UX Design for Mobile",
    description:
      "We design intuitive, engaging mobile interfaces that follow platform guidelines while delivering unique experiences.",
    features: ["Wireframing", "Prototyping", "User Testing", "Design Systems"],
  },
  {
    icon: <BiSolidZap className="h-10 w-10" />,
    title: "App Performance Optimization",
    description:
      "We optimize your mobile applications for speed, battery efficiency, and smooth performance across devices.",
    features: [
      "Memory Management",
      "Battery Optimization",
      "Load Time Reduction",
      "Animation Smoothness",
    ],
  },
  {
    icon: <FaShieldAlt className="h-10 w-10" />,
    title: "App Security & Compliance",
    description:
      "We implement robust security measures to protect user data and ensure compliance with regulations.",
    features: [
      "Secure Authentication",
      "Data Encryption",
      "GDPR Compliance",
      "Security Audits",
    ],
  },
  {
    icon: <HiRefresh className="h-10 w-10" />,
    title: "App Maintenance & Updates",
    description:
      "We provide ongoing support, maintenance, and updates to keep your app running smoothly and up-to-date.",
    features: [
      "Bug Fixes",
      "OS Updates",
      "Feature Enhancements",
      "Performance Monitoring",
    ],
  },
];

export const toolCategories = {
  uiux: [
    "Figma",
    "Adobe XD",
    "Sketch",
    "Framer",
    "Zeplin",
    "InVision",
    "Principle",
    "Illustrator",
    "Photoshop",
  ],
  development: [
    "Android Studio",
    "Xcode",
    "Visual Studio Code",
    "Flutter",
    "React Native",
    "Kotlin",
    "Swift",
    "Expo",
    "Jetpack Compose",
    "SwiftUI",
  ],
  testing: [
    "Firebase Test Lab",
    "Appium",
    "Detox",
    "JUnit",
    "Espresso",
    "XCTest",
    "BrowserStack",
    "TestFlight",
    "Bugfender",
    "Sentry",
  ],
  analytics: [
    "Firebase Analytics",
    "Mixpanel",
    "Amplitude",
    "Google Analytics",
    "UXCam",
    "Appsflyer",
    "Segment",
  ],
  collaboration: [
    "Notion",
    "Slack",
    "Jira",
    "Trello",
    "Miro",
    "Confluence",
    "ClickUp",
    "Linear",
  ],
  backend: [
    "Firebase",
    "Supabase",
    "AWS Amplify",
    "MongoDB Atlas",
    "Node.js",
    "Express",
    "Hasura",
    "Strapi",
  ],
};


