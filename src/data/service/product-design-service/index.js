import {
  FaUsers,
  FaLightbulb,
  FaPalette,
  FaSearch,
  FaCompass,
  FaCheckCircle,
} from "react-icons/fa";
import { RiLayout4Fill } from "react-icons/ri";
import { IoLayers } from "react-icons/io5";
import { BiSolidZap } from "react-icons/bi";
import { FiPenTool, FiTarget } from "react-icons/fi";
import { IoSparkles } from "react-icons/io5";
import { FaRepeat } from "react-icons/fa6";

export const services = [
  {
    icon: <FaUsers className="h-10 w-10" />,
    title: "User Research & Analysis",
    description:
      "We uncover deep insights about your users through interviews, surveys, and behavioral analysis to inform design decisions.",
    features: [
      "User Interviews",
      "Usability Testing",
      "Persona Development",
      "Journey Mapping",
    ],
  },
  {
    icon: <FaLightbulb className="h-10 w-10" />,
    title: "Product Strategy",
    description:
      "We align your product vision with business goals and user needs to create a roadmap for success.",
    features: [
      "Market Analysis",
      "Competitive Research",
      "Feature Prioritization",
      "Product Roadmapping",
    ],
  },
  {
    icon: <RiLayout4Fill className="h-10 w-10" />,
    title: "UI/UX Design",
    description:
      "We create intuitive, engaging interfaces that delight users while achieving your business objectives.",
    features: [
      "Wireframing",
      "Visual Design",
      "Interaction Design",
      "Design Systems",
    ],
  },
  {
    icon: <IoLayers className="h-10 w-10" />,
    title: "Prototyping & Testing",
    description:
      "We bring your ideas to life with interactive prototypes that can be tested and refined before development.",
    features: [
      "Low-fi Prototypes",
      "High-fi Mockups",
      "Interactive Prototypes",
      "User Testing",
    ],
  },
  {
    icon: <FaPalette className="h-10 w-10" />,
    title: "Brand & Identity Design",
    description:
      "We develop cohesive brand identities that communicate your values and resonate with your target audience.",
    features: [
      "Logo Design",
      "Brand Guidelines",
      "Visual Identity",
      "Brand Strategy",
    ],
  },
  {
    icon: <BiSolidZap className="h-10 w-10" />,
    title: "Design Implementation",
    description:
      "We work closely with development teams to ensure designs are implemented with pixel-perfect precision.",
    features: [
      "Design Handoff",
      "Developer Collaboration",
      "Design QA",
      "Implementation Support",
    ],
  },
];

export const processSteps = [
  {
    icon: <FaSearch className="h-6 w-6" />,
    title: "Discovery",
    description:
      "We start by understanding your business, users, and market to identify opportunities and challenges.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaLightbulb className="h-6 w-6" />,
    title: "Ideation",
    description:
      "We generate a wide range of creative ideas through collaborative workshops and design thinking exercises.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FiPenTool className="h-6 w-6" />,
    title: "Conceptualization",
    description:
      "We refine the most promising ideas into concrete concepts with initial sketches and wireframes.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaCompass className="h-6 w-6" />,
    title: "Validation",
    description:
      "We test concepts with real users to gather feedback and validate assumptions before moving forward.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <BiSolidZap className="h-6 w-6" />,
    title: "Refinement",
    description:
      "We iterate on the design based on user feedback, enhancing usability and visual appeal.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: <FaCheckCircle className="h-6 w-6" />,
    title: "Finalization",
    description:
      "We polish the design to perfection, preparing all assets for development and implementation.",
    color: "from-orange-500 to-orange-600",
  },
];

export const visionPillars = [
  {
    icon: <FaUsers className="h-6 w-6" />,
    title: "User-Centered",
    description:
      "We place users at the heart of everything we design, creating products that address real needs and solve real problems.",
  },
  {
    icon: <FiTarget className="h-6 w-6" />,
    title: "Business-Aligned",
    description:
      "We ensure our designs not only delight users but also drive business growth and achieve strategic objectives.",
  },
  {
    icon: <IoSparkles className="h-6 w-6" />,
    title: "Innovation-Driven",
    description:
      "We push boundaries and explore new possibilities to create unique, forward-thinking solutions.",
  },
  {
    icon: <FaRepeat className="h-6 w-6" />,
    title: "Iterative Excellence",
    description:
      "We believe in continuous improvement through testing, learning, and refining our designs.",
  },
];

export const toolCategories = {
  design: [
    "Figma",
    "Adobe XD",
    "Sketch",
    "Illustrator",
    "Photoshop",
    "InVision",
    "Principle",
    "After Effects",
    "Framer",
  ],
  research: [
    "UserTesting",
    "Hotjar",
    "Lookback",
    "Optimal Workshop",
    "Maze",
    "Dovetail",
    "Miro",
    "UserZoom",
    "Qualtrics",
  ],
  prototyping: [
    "Figma Prototyping",
    "ProtoPie",
    "Framer",
    "InVision",
    "Marvel",
    "Axure RP",
    "Adobe XD",
    "Origami Studio",
    "Webflow",
  ],
  collaboration: [
    "Figma",
    "Zeplin",
    "Abstract",
    "InVision DSM",
    "Notion",
    "Slack",
    "Miro",
    "Confluence",
    "Airtable",
  ],
};

export const testimonials = [
  {
    quote:
      "Their design team completely transformed our product. The user experience is now intuitive and engaging, and our customers love it. The increase in user retention has been remarkable.",
    author: "Michael Chen",
    position: "CPO at TechVenture",
    company: "TechVenture",
  },
  {
    quote:
      "The design process was collaborative and insightful. They didn't just create beautiful interfaces; they solved real business problems through thoughtful design solutions.",
    author: "Sarah Johnson",
    position: "Director of Product",
    company: "FinanceApp",
  },
  {
    quote:
      "Working with their design team was a game-changer for our startup. They helped us refine our product vision and create a design language that truly resonates with our target audience.",
    author: "Alex Rodriguez",
    position: "Founder & CEO",
    company: "HealthTech Solutions",
  },
];
