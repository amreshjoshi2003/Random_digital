"use client";
import {
  FaSearch,
  FaLightbulb,
  FaFlask,
  FaMicroscope,
  FaRocket,
  FaBrain,
  FaDatabase,
  FaGlobe,
  FaShieldAlt,
} from "react-icons/fa";
import { IoBarChart } from "react-icons/io5";
import { BsCpuFill } from "react-icons/bs";
import { FiSmartphone } from "react-icons/fi";

export const processSteps = [
  {
    icon: <FaSearch className="h-6 w-6" />,
    title: "Exploration",
    description:
      "Identifying opportunities and challenges through market research and trend analysis.",
  },
  {
    icon: <FaLightbulb className="h-6 w-6" />,
    title: "Ideation",
    description:
      "Generating innovative concepts and solutions through collaborative workshops.",
  },
  {
    icon: <FaFlask className="h-6 w-6" />,
    title: "Experimentation",
    description:
      "Testing hypotheses and validating concepts through rapid prototyping.",
  },
  {
    icon: <FaMicroscope className="h-6 w-6" />,
    title: "Research",
    description:
      "Conducting in-depth analysis and gathering data to refine concepts.",
  },
  {
    icon: <FaRocket className="h-6 w-6" />,
    title: "Implementation",
    description: "Developing and deploying innovative solutions at scale.",
  },
  {
    icon: <IoBarChart className="h-6 w-6" />,
    title: "Evaluation",
    description:
      "Measuring impact and gathering insights to inform future innovation.",
  },
];

export const technologies = [
  {
    icon: <FaBrain className="h-10 w-10" />,
    title: "Artificial Intelligence",
    description:
      "Exploring advanced machine learning algorithms, natural language processing, and computer vision to create intelligent systems.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaDatabase className="h-10 w-10" />,
    title: "Blockchain",
    description:
      "Researching distributed ledger technologies for secure, transparent, and tamper-proof data management solutions.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaGlobe className="h-10 w-10" />,
    title: "Internet of Things",
    description:
      "Developing connected device ecosystems that generate valuable data and enable smart automation capabilities.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <BsCpuFill className="h-10 w-10" />,
    title: "Quantum Computing",
    description:
      "Investigating quantum algorithms and applications to solve complex problems beyond classical computing capabilities.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaShieldAlt className="h-10 w-10" />,
    title: "Cybersecurity",
    description:
      "Advancing threat detection, prevention, and response mechanisms to protect against evolving digital threats.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FiSmartphone className="h-10 w-10" />,
    title: "Extended Reality",
    description:
      "Creating immersive AR/VR/MR experiences that transform how users interact with digital content and environments.",
    color: "from-orange-500 to-orange-600",
  },
];
