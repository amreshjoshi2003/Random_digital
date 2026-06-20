import { IoBarChart } from "react-icons/io5";
import { FaCloudArrowUp } from "react-icons/fa6";
import {
  FaCompass,
  FaDatabase,
  FaGlobe,
  FaLightbulb,
  FaSearch,
  FaUsers,
} from "react-icons/fa";
import { MdOutlineSmartphone } from "react-icons/md";
import { HiOutlineRefresh } from "react-icons/hi";
import { BsCpuFill } from "react-icons/bs";

export const services = [
  {
    icon: <IoBarChart className="h-10 w-10" />,
    title: "Digital Strategy",
    description:
      "Develop a comprehensive roadmap for leveraging digital technologies to achieve business objectives.",
    features: [
      "Competitive Analysis",
      "Technology Assessment",
      "Digital Roadmapping",
      "ROI Modeling",
    ],
  },
  {
    icon: <FaCloudArrowUp className="h-10 w-10" />,
    title: "Cloud Migration",
    description:
      "Modernize your infrastructure by moving applications and data to secure, scalable cloud platforms.",
    features: [
      "Cloud Readiness Assessment",
      "Migration Planning",
      "Implementation",
      "Optimization",
    ],
  },
  {
    icon: <FaDatabase className="h-10 w-10" />,
    title: "Data Transformation",
    description:
      "Unlock the value of your data through advanced analytics, visualization, and AI/ML solutions.",
    features: [
      "Data Strategy",
      "Analytics Implementation",
      "Predictive Modeling",
      "Visualization",
    ],
  },
  {
    icon: <MdOutlineSmartphone className="h-10 w-10" />,
    title: "Digital Experience",
    description:
      "Create seamless, personalized customer experiences across all digital touchpoints.",
    features: [
      "UX/UI Design",
      "Mobile Optimization",
      "Omnichannel Strategy",
      "Customer Journey Mapping",
    ],
  },
  {
    icon: <FaGlobe className="h-10 w-10" />,
    title: "Digital Operations",
    description:
      "Streamline business processes through automation, integration, and workflow optimization.",
    features: [
      "Process Automation",
      "Workflow Optimization",
      "Systems Integration",
      "DevOps Implementation",
    ],
  },
  {
    icon: <FaUsers className="h-10 w-10" />,
    title: "Change Management",
    description:
      "Ensure successful adoption of new technologies through effective organizational change strategies.",
    features: [
      "Stakeholder Alignment",
      "Training Programs",
      "Communication Planning",
      "Adoption Measurement",
    ],
  },
];

export const approachSteps = [
  {
    icon: <FaSearch className="h-6 w-6" />,
    title: "Assessment",
    description:
      "We evaluate your current digital maturity, identify gaps, and uncover opportunities for transformation.",
  },
  {
    icon: <FaLightbulb className="h-6 w-6" />,
    title: "Strategy",
    description:
      "We develop a comprehensive digital transformation roadmap aligned with your business objectives.",
  },
  {
    icon: <FaCompass className="h-6 w-6" />,
    title: "Solution Design",
    description:
      "We architect innovative solutions that leverage the right technologies for your specific needs.",
  },
  {
    icon: <BsCpuFill className="h-6 w-6" />,
    title: "Implementation",
    description:
      "We execute the transformation initiatives with agility, precision, and minimal disruption.",
  },
  {
    icon: <HiOutlineRefresh className="h-6 w-6" />,
    title: "Change Management",
    description:
      "We ensure successful adoption through effective training, communication, and support.",
  },
  {
    icon: <IoBarChart className="h-6 w-6" />,
    title: "Continuous Improvement",
    description:
      "We measure outcomes, gather insights, and refine the approach to maximize business value.",
  },
];
