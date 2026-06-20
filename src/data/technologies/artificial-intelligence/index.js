import { FaRegMessage, FaHeartPulse } from "react-icons/fa6";
import { LuBrain } from "react-icons/lu";
import {
  FaEye,
  FaBuilding,
  FaShoppingBag,
  FaRobot,
  FaBrain,
  FaSearch,
  FaCogs,
} from "react-icons/fa";
import { IoAnalyticsSharp } from "react-icons/io5";
import { MdOutlineSupportAgent } from "react-icons/md";

export const features = [
  {
    icon: <LuBrain className="h-8 w-8" />,
    title: "Machine Learning",
    description:
      "Develop models that learn from data and improve over time to make accurate predictions and decisions.",
  },
  {
    icon: <FaRegMessage className="h-8 w-8" />,
    title: "Natural Language Processing",
    description:
      "Enable machines to understand, interpret, and generate human language in useful ways.",
  },
  {
    icon: <FaEye className="h-8 w-8" />,
    title: "Computer Vision",
    description:
      "Create systems that can identify, process, and analyze images and video content.",
  },
];

export const useCases = [
  {
    icon: <FaBuilding className="h-6 w-6" />,
    title: "Manufacturing",
    description:
      "Optimize production processes, predict equipment failures, and improve quality control through AI-powered systems.",
  },
  {
    icon: <FaShoppingBag className="h-6 w-6" />,
    title: "Retail",
    description:
      "Enhance customer experiences, optimize inventory, and personalize marketing through intelligent AI solutions.",
  },
  {
    icon: <FaHeartPulse className="h-6 w-6" />,
    title: "Healthcare",
    description:
      "Improve diagnostics, personalize treatment plans, and streamline administrative tasks with AI technologies.",
  },
];

export const services = [
  {
    icon: <FaRobot className="h-10 w-10" />,
    title: "AI Model Development",
    description:
      "Custom AI and machine learning model development tailored for business-specific data and goals.",
    features: [
      "Supervised & Unsupervised Learning",
      "Deep Learning Models",
      "Model Optimization",
      "Training & Evaluation",
    ],
  },
  {
    icon: <FaBrain className="h-10 w-10" />,
    title: "Natural Language Processing (NLP)",
    description:
      "Enable machines to understand, interpret, and generate human language using cutting-edge NLP techniques.",
    features: [
      "Chatbots & Virtual Assistants",
      "Text Classification",
      "Sentiment Analysis",
      "Entity Recognition",
    ],
  },
  {
    icon: <FaSearch className="h-10 w-10" />,
    title: "Computer Vision",
    description:
      "Leverage image and video analysis capabilities for object detection, facial recognition, and more.",
    features: [
      "Image Classification",
      "Object Detection",
      "Facial Recognition",
      "Video Processing",
    ],
  },
  {
    icon: <IoAnalyticsSharp className="h-10 w-10" />,
    title: "AI-Powered Analytics",
    description:
      "Advanced analytics solutions that turn data into insights using AI and predictive modeling.",
    features: [
      "Predictive Analytics",
      "Anomaly Detection",
      "Customer Segmentation",
      "Business Intelligence",
    ],
  },
  {
    icon: <FaCogs className="h-10 w-10" />,
    title: "AI Integration & Automation",
    description:
      "Integrate AI solutions into existing systems and automate workflows to increase efficiency.",
    features: [
      "AI API Integration",
      "Process Automation",
      "RPA with AI",
      "System Compatibility",
    ],
  },
  {
    icon: <MdOutlineSupportAgent className="h-10 w-10" />,
    title: "AI Consulting",
    description:
      "Strategic consulting on AI adoption, feasibility, and implementation tailored to your business needs.",
    features: [
      "AI Readiness Assessment",
      "Solution Architecture",
      "Use Case Discovery",
      "Roadmap Development",
    ],
  },
];
