import {
  FaGamepad,
  FaTools,
  FaBookReader,
  FaCloud,
  FaServer,
  FaLock,
  FaNetworkWired,
  FaDatabase,
  FaShieldAlt,
  FaRegClock,
} from "react-icons/fa";
import {
  MdOutlineHealthAndSafety,
  MdOutlineShoppingCart,
} from "react-icons/md";
import { IoIosAnalytics } from "react-icons/io";

export const features = [
  {
    icon: <FaCloud className="h-8 w-8" />,
    title: "Scalable Infrastructure",
    description:
      "Deploy scalable cloud infrastructure to handle varying workloads and business demands.",
  },
  {
    icon: <FaServer className="h-8 w-8" />,
    title: "Serverless Computing",
    description:
      "Run code without managing servers to simplify deployment and reduce operational overhead.",
  },
  {
    icon: <FaLock className="h-8 w-8" />,
    title: "Secure Cloud Storage",
    description:
      "Store, access, and manage data with robust encryption and compliance support.",
  },
  {
    icon: <FaNetworkWired className="h-8 w-8" />,
    title: "Hybrid & Multi-Cloud",
    description:
      "Integrate and orchestrate multiple cloud platforms to increase flexibility and avoid vendor lock-in.",
  },
];

export const useCases = [
  {
    icon: <FaGamepad className="h-6 w-6" />,
    title: "App Hosting & Scaling",
    description:
      "Deploy web and mobile apps globally with autoscaling and high availability.",
  },
  {
    icon: <MdOutlineHealthAndSafety className="h-6 w-6" />,
    title: "Healthcare Data Management",
    description:
      "Securely manage patient records, analytics, and compliance in cloud environments.",
  },
  {
    icon: <MdOutlineShoppingCart className="h-6 w-6" />,
    title: "E-commerce Infrastructure",
    description:
      "Build resilient and scalable e-commerce systems with integrated analytics and monitoring.",
  },
  {
    icon: <FaTools className="h-6 w-6" />,
    title: "CI/CD & DevOps",
    description:
      "Streamline development with continuous integration, deployment pipelines, and infrastructure as code.",
  },
  {
    icon: <FaBookReader className="h-6 w-6" />,
    title: "Remote Education Platforms",
    description:
      "Support online learning platforms with scalable content delivery and global access.",
  },
];

export const services = [
  {
    icon: <FaCloud className="h-10 w-10" />,
    title: "Cloud Infrastructure Setup",
    description:
      "Set up and manage scalable cloud infrastructure, ensuring reliability and cost-efficiency.",
    features: [
      "Cloud Architecture Design",
      "Multi-cloud Strategy",
      "Scalable Solutions",
      "High Availability Setup",
    ],
  },
  {
    icon: <FaDatabase className="h-10 w-10" />,
    title: "Cloud Data Management",
    description:
      "Manage and migrate your data securely across cloud environments with minimal downtime.",
    features: [
      "Cloud Storage Solutions",
      "Data Backup & Disaster Recovery",
      "Database Migration",
      "Big Data Analytics",
    ],
  },
  {
    icon: <FaServer className="h-10 w-10" />,
    title: "Cloud Hosting & Virtualization",
    description:
      "Provide managed cloud hosting services to host applications, websites, and services.",
    features: [
      "Virtual Servers",
      "Load Balancing",
      "Web Hosting",
      "Server Monitoring & Scaling",
    ],
  },
  {
    icon: <FaShieldAlt className="h-10 w-10" />,
    title: "Cloud Security Solutions",
    description:
      "Ensure your cloud infrastructure is secure and compliant with the latest security protocols.",
    features: [
      "Identity & Access Management",
      "Encryption & Data Security",
      "Compliance Audits",
      "Threat Detection & Monitoring",
    ],
  },
  {
    icon: <IoIosAnalytics className="h-10 w-10" />,
    title: "Cloud Analytics & Insights",
    description:
      "Leverage cloud-based tools to analyze large data sets, generate insights, and make informed decisions.",
    features: [
      "Real-time Analytics",
      "Data Visualization",
      "Predictive Modeling",
      "Business Intelligence Solutions",
    ],
  },
  {
    icon: <FaRegClock className="h-10 w-10" />,
    title: "Cloud Automation & DevOps",
    description:
      "Automate your infrastructure and development pipelines to improve efficiency and reduce human error.",
    features: [
      "CI/CD Pipeline Setup",
      "Infrastructure as Code (IaC)",
      "Automated Testing & Deployment",
      "Serverless Computing",
    ],
  },
];
