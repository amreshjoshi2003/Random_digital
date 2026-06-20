import {
  FaStethoscope,
  FaUsers,
  FaBrain,
  FaShieldAlt,
  FaClock,
  FaMicroscope,
} from "react-icons/fa";
import { FiFileText } from "react-icons/fi";
import { FaHeartPulse } from "react-icons/fa6";
import { CiPill } from "react-icons/ci";
import { healthcare } from "../../../../public"; // ✅ adjust this if you're using a static file or need to use next/image

export const healthcareContent = {
  hero: {
    badge: "HEALTHCARE SOLUTIONS",
    title: "Transforming Healthcare with Innovative Technology",
    subtitle:
      "We deliver cutting-edge digital solutions that enhance patient care, streamline operations, and improve healthcare outcomes.",
    primaryButtonText: "Explore Healthcare Solutions",
    primaryButtonLink: "/healthcare/solutions",
    secondaryButtonText: "Schedule a Consultation",
    secondaryButtonLink: "/contact",
    image: healthcare,
    stats: [
      { value: "98%", label: "Patient Satisfaction" },
      { value: "40%", label: "Reduced Admin Time" },
      { value: "3x", label: "Faster Diagnoses" },
    ],
  },
  solutions: {
    title: "Healthcare Solutions",
    subtitle:
      "Comprehensive digital solutions designed specifically for healthcare providers, payers, and patients.",
    items: [
      {
        icon: <FiFileText />,
        title: "Electronic Health Records",
        description:
          "Secure, interoperable EHR systems that streamline documentation and improve care coordination.",
      },
      {
        icon: <FaHeartPulse />,
        title: "Remote Patient Monitoring",
        description:
          "IoT-enabled solutions for continuous monitoring of patient vitals and health metrics.",
      },
      {
        icon: <FaBrain />,
        title: "AI-Powered Diagnostics",
        description:
          "Machine learning algorithms that assist in accurate and early diagnosis of conditions.",
      },
      {
        icon: <FaUsers />,
        title: "Telehealth Platforms",
        description:
          "Secure video consultation platforms connecting patients with healthcare providers remotely.",
      },
      {
        icon: <FaShieldAlt />,
        title: "Healthcare Data Security",
        description:
          "HIPAA-compliant security solutions protecting sensitive patient information.",
      },
      {
        icon: <FaMicroscope />,
        title: "Clinical Trial Management",
        description:
          "End-to-end platforms for managing and optimizing clinical trials and research.",
      },
    ],
  },
  benefits: {
    title: "Benefits for Healthcare Organizations",
    subtitle:
      "Our solutions help healthcare providers deliver better care while improving operational efficiency.",
    items: [
      {
        icon: <FaStethoscope />,
        title: "Enhanced Patient Care",
        description:
          "Improve patient outcomes through better data access, coordination, and clinical decision support.",
      },
      {
        icon: <FaClock />,
        title: "Operational Efficiency",
        description:
          "Streamline administrative workflows and reduce manual tasks through automation.",
      },
      {
        icon: <FaShieldAlt />,
        title: "Regulatory Compliance",
        description:
          "Stay compliant with HIPAA, GDPR, and other healthcare regulations with built-in safeguards.",
      },
      {
        icon: <CiPill />,
        title: "Medication Management",
        description:
          "Reduce medication errors and improve adherence with digital medication management.",
      },
    ],
  },
};
