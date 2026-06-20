import {
  FaCloud,
  FaSyncAlt,
  FaTools,
  FaShieldAlt,
  FaChartLine,
  FaMobileAlt,
  FaUsers,
  FaBolt,
  FaCodeBranch,
} from "react-icons/fa";
import { RiSecurePaymentLine } from "react-icons/ri";
import { saas } from "../../../../public";

export const saasContent = {
  hero: {
    badge: "SAAS SOLUTIONS",
    title: "Scalable SaaS Platforms for Modern Businesses",
    subtitle:
      "We help businesses build, scale, and maintain cloud-native SaaS platforms with seamless user experiences, robust security, and rapid deployment capabilities.",
    primaryButtonText: "Explore SaaS Services",
    secondaryButtonText: "Request a Demo",
    image: saas,
    stats: [
      { value: "99.9%", label: "Uptime Guarantee" },
      { value: "2x", label: "Faster Time to Market" },
      { value: "70%", label: "Cost Reduction via Automation" },
    ],
  },
  solutions: {
    title: "SaaS Development Services",
    subtitle:
      "End-to-end SaaS application development tailored to your business needs and scalable to global demands.",
    items: [
      {
        icon: <FaCloud />,
        title: "Multi-Tenant Architecture",
        description:
          "Efficient and scalable cloud infrastructure with secure data isolation for each customer.",
      },
      {
        icon: <FaSyncAlt />,
        title: "Subscription & Billing Systems",
        description:
          "Robust payment integrations with flexible billing models, trials, and license management.",
      },
      {
        icon: <FaTools />,
        title: "DevOps & CI/CD Pipelines",
        description:
          "Streamlined deployment processes with automated testing, version control, and rollback support.",
      },
      {
        icon: <FaShieldAlt />,
        title: "Security & Compliance",
        description:
          "Implement best practices for data protection, GDPR compliance, and identity management.",
      },
      {
        icon: <FaMobileAlt />,
        title: "Cross-Platform Accessibility",
        description:
          "Responsive web apps and mobile-ready solutions for global reach and consistent experiences.",
      },
      {
        icon: <FaChartLine />,
        title: "Analytics & Performance Monitoring",
        description:
          "Real-time dashboards, user tracking, and metrics to optimize platform usage and retention.",
      },
    ],
  },
  benefits: {
    title: "Why Choose Us for SaaS Development?",
    subtitle:
      "We bring your SaaS vision to life with agile development, cloud-native infrastructure, and unmatched scalability.",
    items: [
      {
        icon: <FaBolt />,
        title: "Faster MVP Launch",
        description:
          "Quickly validate your idea with a minimal viable product and iterate with user feedback.",
      },
      {
        icon: <FaCodeBranch />,
        title: "Scalable Code Architecture",
        description:
          "Modular, future-proof architecture designed to scale as your user base grows.",
      },
      {
        icon: <RiSecurePaymentLine />,
        title: "Secure Payment Integration",
        description:
          "Built-in integrations with Stripe, PayPal, Razorpay, and more for seamless global payments.",
      },
      {
        icon: <FaUsers />,
        title: "User-Centric Design",
        description:
          "Engaging UX/UI designs to maximize adoption and customer satisfaction.",
      },
    ],
  },
};
