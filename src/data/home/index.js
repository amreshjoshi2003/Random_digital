import { LuBrainCircuit } from "react-icons/lu";
import {
  MdBusiness,
  MdDeveloperMode,
  MdPhoneAndroid,
  MdWeb,
} from "react-icons/md";
import { SiHiveBlockchain } from "react-icons/si";
import aiimg from "../../../public/homeimg/aiimg.webp";
import appimg from "../../../public/homeimg/appimg.png";
import ep from "../../../public/homeimg/ep.png";
import fanews from "../../../public/homeimg/fanews.png";
// import litconnect from "../../../public/homeimg/litconnect.jpeg";
import raza from "../../../public/homeimg/raza.png";
import socialimg from "../../../public/homeimg/socialimg.png";
import vds from "../../../public/homeimg/vds.jpeg";
import webimg from "../../../public/homeimg/webimg.webp";
import PopupImg from "../../../public/popup-img.png";
const slide1 = "/homeimg/main.jpg";

const logoBig = "/images/logo-big.png";
const logoSmall = "/images/logo-small.png";
const serviceImg = "/images/services-bg.jpg";
const testimonialImg = "/homeimg/testimonial.png";
const contactImg = "/homeimg/contact.jpg";
const whatsapp = "/images/whatsapp.png";

//service page background
const serviceBg = "/servicesimg/ai-bg.png";
const footerBg = "/footer-bg.jpg";
export {
  contactImg, footerBg, logoBig,
  logoSmall, PopupImg, serviceBg, serviceImg,
  testimonialImg, whatsapp
};

export const navLinks = [
  // {
  //   id: "coreteam",
  //   title: "CoreTeam",
  //   url: "/coreteam",
  //   children: [
  //     {
  //       id: "coreteam",
  //       title: "Core Team",
  //       url: "/about",
  //     },
  //           {
  //       id: "career",
  //       title: "Careers",
  //       url: "/career",
  //     },      {
  //       id: "csr",
  //       title: "CSR",
  //       url: "/about",
  //     },  
  //   ]
  // },
  {
    id: "services",
    title: "Services",
    url: "/services",
    children: [
      {
        id: "markiting",
        title: "Digital Marketing Services",
        url : "/markiting",
      },
       {
        id: "Shopify and E-Commerce Store ",
        title: "Shopify and E-Commerce Store ",
        url : "/shopify ",
      },
      {
        id: "wordpress ",
        title: "Professional WordPress Development ",
        url : "/wordpress ",
      },
       {
        id: "mobileApp",
        title: "Mobile App Development",
        url : "/mobileapp",
      },
        {
        id: "hire",
        title: "Hire Us",
        url : "/hire",
      },

      {
  "id": "AI Agent",
  "title": "AI Agent",
  "url": "/ai-agent"
},
{
        id: "seoEcommerce",
        title: "SeoEcommerce",
        url : "/seo-ecommerce",
      },
      //      {
      //   id: "android-application-development",
      //   title: "Android App Development",
      //   url : "/android-application-development",
      // },
                 {
        id: "software-development",
        title: "Software Development",
        url : "/software-development",
      },
              {
        id: "product-design-services",
        title: "Ideation & Design",
        url : "/product-design-services",
      },
      //  {
      //   id: "mobile-application-development",
      //   title: "Mobile App Dev",
      //   url : "/mobile-application-development",
      // },
        {
        id: "research-innovation",
        title: "Research & Innovation",
        url : "/research-innovation",
      },
            {
        id: "digital-transformation",
        title: "Digital Transformation",
        url : "/digital-transformation",
      },
    ]
  },
 
  {
     id: "technologies",
     title: "Tech",
     url: "/blockchain",
     children: [
      {
        id: "blockchain",
        title: "Blockchain",
        url: "/blockchain",
      },
         {
        id: "artificial-intelligence",
        title: "Artificial Intelligence",
        url: "/artificial-intelligence",
      },   {
        id: "ar-and-vr",
        title: "AR and VR",
        url: "/ar-and-vr",
      },   {
        id: "cloud-computing",
        title: "Cloud Computing",
        url: "/cloud-computing",
      },   {
        id: "internet-of-things",
        title: "Internet of Things",
        url: "/internet-of-things",
      },   {
        id: "metaverse-development",
        title: "Metaverse Development",
        url: "/metaverse-development",
      },   {
        id: "nft-development",
        title: "NFT Development",
        url: "/nft-development",
      },
     ]
  },

  {
     id:"industries",
     title:"Industries",
     url:"/healthcare",
     children: [
      {
        id:"healthcare",
        title:"Healthcare",
        url:"/healthcare",
      }, {
        id:"education",
        title:"Education",
        url:"/education",
      }, {
        id:"saas",
        title:"SaaS",
        url:"/saas",
      }, {
        id:"finance",
        title:"Finance",
        url:"/finance",
      }, {
        id:"on-demand",
        title:"On Demand",
        url:"/on-demand",
      }, {
        id:"ecommerce",
        title:"E-Commerce",
        url:"/ecommerce",
      }, {
        id:"logistics",
        title:"Logistics",
        url:"/logistics",
      }, 
]
  },
    {
    id: "portfolio",
    title: "Portfolio",
    url: "/portfolio",
    children:[
       {
            id: "newstapri",
        title: "Newstapri",
        url: "/portfolio/newstapri",
       },
      //   {
      //   id: "litconnect",
      //   title: "Litconnect",
      //   url: "/portfolio/litconnect",
      // },
      {
            id: "vdsnews",
        title: "VDS NEWS",
        url: "/portfolio/vdsnews",
      },{
        id: "raga5g",
        title: "RAZA 5G",
        url: "/portfolio/raza5g",
      },
      {
        id: "ssesengineers",
        title: "SSE&S Engineers",
        url: "/portfolio/ssesengineers",
      },

      
    ],
  },
  
  {
     
        id: "hire",
        title: "Hire Us",
        url : "/hire",
     
  },
   {
    id: "clients",
    title: "Clients",
    url: "/clients",
    //  children:[
    //    {
    //         id: "amreshjoshi",
    //     title: "Amreshjoshi",
    //     url: "/portfolio/newstapri",
    //    },
      
      
    // ],
  },
   {
    id: "About",
    title: "About",
    url: "/about",
    //  children:[
    //    {
    //         id: "coreteam",
    //     title: "CoreTeam",
    //     url: "/coreteam",
    //    },
      
      
    // ],
  },
];

export const slides = [
  {
    title: "Trusted Web Development Company Delivering Global Digital Solutions",
    description:
      "We’re a leading app and web development company specializing in high-performing, scalable, and user-friendly digital solutions. As a best web development company, we deliver innovative websites and mobile apps powered by AI-driven web site development and modern technologies. Whether you’re looking for a trusted web development company near you or a reliable web development agency for global success, our expert team ensures world-class results that help your business grow and thrive.",
    banner: slide1,
    image: webimg,
    button: "/services",
  },
  {
    title: "Your Trusted Partner for App & Web Development Excellence",
    description:
      "We are a leading app and web development company providing custom mobile app development and advanced web solutions for businesses across the globe. As one of the best web development companies, we combine innovation, AI-driven web site development, and cutting-edge technology to deliver scalable, high-performance, and user-friendly digital products. Whether you’re looking for a reliable web development company near you or a trusted web development agency for your global business, our expert team ensures exceptional results that fuel your growth and success.",
    banner: slide1,
    image: appimg,
    button: "/services",
  },
  {
    title: "Trusted Data-Driven Social Media Marketing Experts",
    description:
      "We’re a leading app and web development company delivering AI-powered web solutions and data-driven marketing that fuel business growth. As a trusted web development agency, we create scalable, high-performance digital experiences for global brands.",
    banner: slide1,
    image: socialimg,
    button: "/services",
  },
  {
    title: "AI-Based Business Intelligence and Digital Transformation Experts",
    description:
      "Unlock smarter decisions with our AI-powered business intelligence solutions. We leverage advanced data analytics, machine learning, and custom software development to transform raw data into powerful, actionable insights. As a trusted digital transformation partner and leading web development agency, we empower businesses to make faster, data-driven decisions that enhance efficiency, boost profitability, and drive sustainable growth.",
    banner: slide1,
    image: aiimg,
    button: "/services",
  },
];

export const servicesData = [
  {
    title: "Web Development",
    icon: <MdWeb className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB"],
    bannerVid: "",
    url: "/services"
  },
  {
    title: "App Development",
    icon: <MdPhoneAndroid className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: ["React Native", "Expo", "Flutter", "Kotlin", "Swift"],
    url: "/mobile-application-development"
  },
  {
    title: "Digital Marketing",
    icon: <MdBusiness className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: [
      "Google Analytics",
      "SEO Tools",
      "Social Media Platforms",
      "WordPress",
    ],
    url: "/digital-transformation"
  },
  {
    title: "Software Development",
    icon: <MdDeveloperMode className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: ["Java", "Python", "C#", ".NET", "Spring Boot"],
    url: "/software-development"
  },
  {
    title: "Artificial Intelligence",
    icon: <LuBrainCircuit className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: ["TensorFlow", "PyTorch", "Scikit-learn", "Keras", "OpenCV"],
    url: "/artificial-intelligence"
  },
  {
    title: "Blockchain Service",
    icon: <SiHiveBlockchain className="text-2xl sm:text-3xl md:text-4xl" />,
    technologies: ["Ethereum", "Hyperledger", "Solidity", "Web3.js", "Truffle"],
    url: "/blockchain"
  },
];

export const clients = [
  { id: 1, name: "vdsnews", logo: vds},
  // {id:2 ,name: "litconnect" , logo: litconnect},
  { id: 3, name: "ep", logo: ep },
  { id: 4, name: "raza", logo: raza },
  { id: 5, name: "fanews", logo: fanews },
 
];

export const testimonials = [
  {
    testimonial:
      "Radoms Digital transformed our operations with a fantastic web app. Professional and detail-oriented throughout. Highly recommend!",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "The mobile app Radoms Digital developed is intuitive and robust. Their team was responsive and understood our vision perfectly.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "Exceptional web app delivery by Radoms Digital. Seamless user experience and great project management. Reliable partner!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];
