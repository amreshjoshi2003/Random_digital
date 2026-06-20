import {
  FaLightbulb,
  FaCode,
  FaCheckCircle,
  FaChartBar,
  FaGlobe,
  FaDatabase,
  FaServer,
  FaCloudUploadAlt,
  FaShieldAlt,
} from "react-icons/fa";
import { IoLayers } from "react-icons/io5";
import { BsCpuFill } from "react-icons/bs";
import { HiRefresh } from "react-icons/hi";

export const methodologySteps = [
  {
    icon: <FaLightbulb className="h-6 w-6" />,
    title: "Discovery & Planning",
    description:
      "We start by understanding your business objectives, target users, and project requirements. Our team conducts thorough research and creates a detailed project roadmap.",
    details: [
      "Requirement gathering and analysis",
      "User research and persona development",
      "Technical feasibility assessment",
      "Project scope definition",
      "Timeline and milestone planning",
    ],
  },
  {
    icon: <IoLayers className="h-6 w-6" />,
    title: "Design & Architecture",
    description:
      "Our architects design a robust system architecture while our UX/UI designers create intuitive interfaces that align with your brand and user expectations.",
    details: [
      "System architecture design",
      "Database schema design",
      "UI/UX wireframing and prototyping",
      "Technology stack selection",
      "Security architecture planning",
    ],
  },
  {
    icon: <FaCode className="h-6 w-6" />,
    title: "Agile Development",
    description:
      "We follow Agile methodologies to ensure transparent, iterative development with regular feedback loops and continuous improvement.",
    details: [
      "Sprint planning and execution",
      "Daily stand-up meetings",
      "Continuous integration and deployment",
      "Regular client demos",
      "Iterative development cycles",
    ],
  },
  {
    icon: <BsCpuFill className="h-6 w-6" />,
    title: "Quality Assurance",
    description:
      "Our QA team conducts comprehensive testing to ensure your software is bug-free, secure, and performs optimally under various conditions.",
    details: [
      "Automated and manual testing",
      "Performance optimization",
      "Security vulnerability assessment",
      "Cross-platform compatibility testing",
      "User acceptance testing",
    ],
  },
  {
    icon: <FaCheckCircle className="h-6 w-6" />,
    title: "Deployment",
    description:
      "We handle the deployment process, ensuring a smooth transition to production environments with minimal downtime and disruption.",
    details: [
      "Production environment setup",
      "Data migration",
      "Deployment automation",
      "Performance monitoring setup",
      "Launch support and troubleshooting",
    ],
  },
  {
    icon: <FaChartBar className="h-6 w-6" />,
    title: "Maintenance & Support",
    description:
      "Our relationship doesn't end at launch. We provide ongoing maintenance, support, and performance monitoring to ensure long-term success.",
    details: [
      "24/7 technical support",
      "Regular updates and patches",
      "Performance monitoring and optimization",
      "Security updates",
      "Feature enhancement planning",
    ],
  },
  {
    icon: <HiRefresh className="h-6 w-6" />,
    title: "Continuous Improvement",
    description:
      "We analyze user feedback and performance metrics to identify opportunities for improvement and innovation.",
    details: [
      "User behavior analysis",
      "Performance metrics review",
      "Feature prioritization",
      "Technology stack updates",
      "Scalability planning",
    ],
  },
];

export const services = [
  {
    icon: <FaGlobe className="h-10 w-10" />,
    title: "Web Application Development",
    description:
      "Custom web applications with responsive design and seamless user experience.",
    features: [
      "Frontend Development",
      "Backend Systems",
      "Progressive Web Apps",
    ],
  },
  {
    icon: <FaDatabase className="h-10 w-10" />,
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed to address your specific business challenges.",
    features: [
      "Business Process Automation",
      "Legacy System Modernization",
      "Integration Services",
    ],
  },
  {
    icon: <FaServer className="h-10 w-10" />,
    title: "Enterprise Solutions",
    description:
      "Robust enterprise-grade applications that scale with your business needs.",
    features: ["ERP Systems", "CRM Solutions", "Business Intelligence"],
  },
  {
    icon: <FaCloudUploadAlt className="h-10 w-10" />,
    title: "Cloud Services",
    description:
      "Cloud-native applications and migration services for enhanced scalability.",
    features: ["Cloud Migration", "Serverless Architecture", "Microservices"],
  },
  {
    icon: <FaShieldAlt className="h-10 w-10" />,
    title: "Cybersecurity Solutions",
    description:
      "Protect your digital assets with our comprehensive security services.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Compliance Solutions",
    ],
  },
  {
    icon: <FaChartBar className="h-10 w-10" />,
    title: "Data Analytics",
    description:
      "Transform your data into actionable insights with advanced analytics.",
    features: [
      "Big Data Processing",
      "Predictive Analytics",
      "Data Visualization",
    ],
  },
];

export const technologies = {
  frontend: [
    "React",
    "Angular",
    "Vue.js",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Material UI",
    "Redux",
    "GraphQL",
  ],
  backend: [
    "Node.js",
    "Python",
    "Java",
    "C#",
    ".NET Core",
    "Express",
    "Django",
    "Spring Boot",
    "Laravel",
  ],
  database: [
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "Elasticsearch",
    "Firebase",
    "DynamoDB",
    "Cassandra",
    "Oracle",
  ],
  cloud: [
    "AWS",
    "Azure",
    "Google Cloud",
    "Kubernetes",
    "Docker",
    "Terraform",
    "Serverless",
    "CI/CD",
    "Microservices",
  ],
  tools: [
    "Git",
    "GitHub Actions",
    "Jenkins",
    "Jira",
    "Confluence",
    "Slack",
    "Figma",
    "Postman",
    "VS Code",
  ],
};
