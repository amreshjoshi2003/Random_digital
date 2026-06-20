// import litconnect from "../../../public/portfolio/litconnect.png";
import newstapri from "../../../public/portfolio/newstapri.png";
import raza from "../../../public/portfolio/raza.png";
import raza_universe from "../../../public/portfolio/raza_universe1.png";
import vdsnews from "../../../public/portfolio/vdsnews.png";
import ssesengineers from"../../../public/ssesengineers.png";
export const projects = [
  {
    id: 1,
    title: "NewsTapri",
    slug: "newstapri",
    description:
      "NewsTapri is a modern news and entertainment platform delivering the latest headlines, trending stories, and engaging content across various categories including politics, sports, technology, and lifestyle.",
    longDescription:
      "NewsTapri is a comprehensive news and entertainment platform that delivers the latest headlines, trending stories, and engaging content across various categories. The platform was designed with user experience in mind, featuring intuitive navigation, personalized content recommendations, and seamless cross-device functionality. With real-time updates and in-depth reporting, NewsTapri keeps readers informed on politics, sports, technology, lifestyle, and more. The platform also incorporates social sharing capabilities and interactive elements to foster community engagement.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Firebase"],
    image: newstapri,
    website: "https://newstapri.com",
    features: [
      "Real-time news updates",
      "Personalized content recommendations",
      "Cross-platform responsive design",
      "Social sharing integration",
      "User comment system",
      "Dark/light mode toggle",
    ],
    clientFeedback:
      "The NewsTapri platform exceeded our expectations in terms of performance and user engagement. The intuitive design and robust backend have significantly improved our content delivery capabilities.",
    timeline: "6 months",
    role: "Full-stack development, UI/UX design, and database architecture",
    challenge:
      "Creating a scalable news platform capable of handling high traffic volumes while maintaining fast load times and real-time content updates.",
    solution:
      "Implemented a Next.js frontend with server-side rendering for SEO optimization, coupled with a Node.js backend and MongoDB for efficient data storage and retrieval. Firebase was utilized for real-time updates and authentication.",
    results:
      "50% increase in user engagement, 30% improvement in page load times, and a 40% growth in daily active users within the first three months of launch.",
  },
  // {
  //   id: 2,
  //   title: "LitConnect - Where Authors and Agents Meet",
  //   slug: "litconnect",
  //   description:
  //     "LitConnect is an innovative platform designed to connect authors, publishers, and readers through engaging virtual book tours, promotions, and literary events.",
  //   longDescription:
  //     "LitConnect revolutionizes the publishing industry by creating a digital ecosystem where authors, agents, publishers, and readers can seamlessly interact. The platform facilitates virtual book tours, online literary events, and promotional campaigns that amplify book visibility and foster community engagement. With features like manuscript submissions, agent matching, and reader feedback systems, LitConnect streamlines the journey from manuscript to published work. The platform's intuitive interface and powerful backend ensure a smooth user experience for all stakeholders in the literary world.",
  //   technologies: ["Flutter", "Node.js", "AWS", "Cognito"],
  //   image: litconnect,
  //   website: "",
  //   features: [
  //     "Author-agent matching algorithm",
  //     "Virtual book tour management",
  //     "Manuscript submission portal",
  //     "Reader engagement analytics",
  //     "Integrated event scheduling",
  //     "Cross-platform mobile application",
  //   ],
  //   // clientFeedback:
  //   //   "LitConnect has transformed how we connect with literary agents and manage our book promotions. The platform's intuitive design and powerful features have significantly streamlined our publishing process.",
  //   // timeline: "8 months",
  //   role: "Mobile app development, backend architecture, and cloud infrastructure",
  //   challenge:
  //     "Building a secure, scalable platform that could handle complex relationships between different user types while maintaining data privacy and intellectual property protection.",
  //   solution:
  //     "Developed a Flutter-based cross-platform application with a Node.js backend, leveraging AWS services for scalability and Cognito for secure authentication and authorization.",
  //   results:
  //     "Successfully connected over 500 authors with suitable agents in the first year, facilitated 200+ virtual book tours, and increased manuscript submission efficiency by 60%.",
  // },
  {
    id: 3,
    title: "VDSNews",
    slug: "vdsnews",
    description:
      "VDS News is a dynamic digital news platform that delivers up-to-date coverage on national and international events, including politics, business, entertainment, and technology.",
    longDescription:
      "VDS News stands at the forefront of digital journalism, offering comprehensive coverage of national and international events across politics, business, entertainment, technology, and more. The platform combines cutting-edge web technologies with thoughtful design to create an immersive news consumption experience. Features include categorized news sections, trending topics, breaking news alerts, and multimedia content integration. The responsive design ensures optimal viewing across all devices, while the robust backend supports high traffic volumes and content management efficiency.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Firebase"],
    image: vdsnews,
    website: "",
    features: [
      "Breaking news notifications",
      "Multimedia content integration",
      "Advanced search functionality",
      "Categorized news sections",
      "User bookmarking system",
      "Interactive data visualizations",
    ],
    clientFeedback:
      "VDS News has significantly improved our digital presence and content delivery capabilities. The platform's performance and user-friendly design have received overwhelmingly positive feedback from our audience.",
    timeline: "5 months",
    role: "Frontend development, CMS integration, and performance optimization",
    challenge:
      "Developing a news platform capable of handling large volumes of content with fast load times, while maintaining a clean, accessible interface for diverse user demographics.",
    solution:
      "Implemented a Next.js frontend with server-side rendering for SEO benefits, integrated with a custom CMS built on Node.js and MongoDB, with Firebase for real-time features and authentication.",
    results:
      "Achieved a 45% increase in page views, 25% reduction in bounce rate, and 35% improvement in average session duration within the first quarter after launch.",
  },
  {
    id: 4,
    title: "Raza5G - Talk Without Borders",
    slug: "raza5g",
    description:
      "Raza.com is a global telecom platform that offers affordable international calling services through its website and mobile app.",
    longDescription:
      "Raza5G is a comprehensive global telecommunications platform that breaks down communication barriers by providing affordable international calling services. The ecosystem includes a feature-rich website built with Next.js and Angular, complemented by a React Native mobile application available on iOS and Android. Users can make high-quality international calls, manage their accounts, recharge balances, and access exclusive calling plans—all through an intuitive interface designed for optimal user experience. The platform incorporates advanced security measures, real-time call quality monitoring, and seamless payment processing to serve a diverse global audience with reliable and cost-effective communication solutions.",
    technologies: [
      "Web-Next.js",
      "Web-Angular",
      "App-React Native",
      "Firebase",
      "Express",
      "MongoDB",
    ],
    image: raza,
    website: "",
    features: [
      "International calling at competitive rates",
      "Cross-platform functionality (web and mobile)",
      "Secure payment processing",
      "Account management dashboard",
      "Call history and analytics",
      "Promotional code system",
      "Auto-recharge capabilities",
    ],
    clientFeedback:
      "Raza5G has transformed our international communication services, providing a reliable and cost-effective solution for our global customer base. The platform's performance and user experience have exceeded our expectations.",
    timeline: "10 months",
    role: "Full-stack development, mobile app development, and system integration",
    challenge:
      "Creating a unified communication platform that works seamlessly across web and mobile interfaces, handles secure payment processing, and maintains high-quality call connections across different global networks.",
    solution:
      "Developed a multi-platform solution with Next.js and Angular for web interfaces and React Native for mobile applications, integrated with a robust Express and MongoDB backend, utilizing Firebase for real-time features and authentication.",
    results:
      "Facilitated over 1 million international calls in the first year, achieved a 98.5% call completion rate, and maintained a 4.7/5 user satisfaction rating across platforms.",
  },
  {
    id: 5,
    title: "Raza Universe App",
    slug: "ragauniverse",
    description: "Stay connected worldwide with Raza – enjoy affordable international calls, instant mobile top-ups, and free Raza-to-Raza voice/video calls.",
    longDescription: "Raza is your one-stop solution for high-quality, low-cost international communication. Call over 200 countries with crystal-clear voice and video using mobile minutes, Wi-Fi, or data. Whether you’re reaching out to family in India, friends in the UK, or colleagues in Nigeria, Raza delivers unbeatable clarity and unbeatable rates—starting from just 1¢ per minute.",
    technologies: [
      "Flutter",
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "WebRTC",
    ],
    image: raza_universe,
    website: "",
features: [
  "High-quality international voice and video calls",
  "Low-cost calling rates starting at 1¢ per minute",
  "Free Raza-to-Raza voice and video calling",
  "Instant mobile top-up to over 200 countries",
  "Auto-refill with 10% bonus minutes",
  "Flexible calling via mobile minutes, Wi-Fi, or data",
  "Call over 200 countries including India, UK, Nigeria, etc.",
  "No contracts, hidden fees, or expiration dates",
  "100% money-back guarantee on unused credit",
  "Free 3-way calling for group conversations",
  "24/7 customer support",
  "Earn rewards with every purchase for free calling credits"
],
clientFeedback: "Raza's team was impressed by the seamless call quality, top-up speed, and user-friendly interface. They praised the consistent delivery throughout the project and the adaptability to real-time feedback.",
timeline: "10 months",
role: "Full Stack Developer – Led the development of real-time calling features, top-up integration, and auto-refill logic across backend and mobile platforms.",
challenge: "Building a high-quality, low-latency international calling system while keeping infrastructure costs low. Integrating secure and fast mobile top-up APIs for over 200 countries, and ensuring seamless user experience on both iOS and Android under varying network conditions.",
solution: "Designed and developed a scalable backend using Node.js and MongoDB to handle high volumes of international calls and top-ups. Integrated Twilio for voice/video calling and Reloadly API for mobile recharge. Implemented auto-refill functionality, Firebase Cloud Messaging for notifications, and optimized performance across mobile platforms using Flutter. Ensured strong data validation and secure payment processing with Stripe.",
results: "Successfully launched the app with over 100,000 downloads within the first few months. Achieved a 99.9% call connection rate and 4.8+ star rating on both iOS and Android stores. Users reported over 30% savings on international calls, and mobile top-up transactions grew by 50% month-over-month.",


  },
  {
  id: 6,
  title: "SSES Engineers",
  slug: "ssesengineers",
  description:
    "SSES Engineers delivers end-to-end fire protection, plumbing, and fuel handling solutions with over four decades of expertise, serving commercial, industrial, and residential sectors.",
  longDescription:
    "SSES Engineers is a trusted engineering firm providing comprehensive solutions in fire protection systems, plumbing, and fuel oil handling across India. With over 40 years of proven expertise, the company specializes in design, installation, testing, commissioning, and maintenance of advanced safety systems. Every project is executed by certified professionals, strictly adhering to national and international standards. From commercial complexes and educational institutions to industrial facilities, healthcare centers, and residential developments, SSES Engineers ensures reliability, safety, and performance at every stage.",
  technologies: ["WordPress", "PHP", "MySQL", "Elementor"],
  image: ssesengineers,
  website: "https://ssesengineersindia.com",
  features: [
    "Comprehensive fire protection system design and installation",
    "Expert plumbing and water management solutions",
    "Reliable fuel oil handling and distribution systems",
    "Certified, ISO-compliant service delivery",
    "24/7 emergency response and support",
    "Tailored solutions for commercial, industrial, and residential sectors"
  ],
  clientFeedback:
    "SSES Engineers commitment to safety, technical expertise, and timely support has significantly improved our operational reliability. Their proactive approach is truly commendable.",
  timeline: "Over 40 years (ongoing)",
  role: "Developed and customized WordPress site with Elementor to highlight services and projects.",
  challenge:
    "Conveying four decades of multifaceted engineering expertise in a modern, user-friendly digital presence—ensuring clarity across diverse service lines while maintaining technical authority.",
  solution:
    "Developed a WordPress website with a clean, responsive UI using Elementor. Organized content around core service categories—fire protection, plumbing, and fuel handling—while showcasing certifications, major projects, and streamlined contact workflows. Optimized navigation for quick sector-specific access.",
  results:
    "Delivered a polished digital presence that strengthens credibility, boosts brand authority, and effectively converts client inquiries into consultations across corporate, institutional, and residential markets."
}

   
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug);
}
