import {
  FaTruck,
  FaBiking,
  FaMobileAlt,
  FaUserClock,
  FaTools,
  FaLock,
  FaMapMarkedAlt,
  FaMoneyCheckAlt,
  FaUsers,
} from "react-icons/fa";
import { onDemand } from "../../../../public";

export const onDemandContent = {
  hero: {
    badge: "ON-DEMAND SOLUTIONS",
    title: "Powering the Future of On-Demand Economy",
    subtitle:
      "We create scalable, intuitive, and real-time on-demand apps that connect users with services—instantly.",
    primaryButtonText: "Explore On-Demand Apps",
    secondaryButtonText: "Request a Demo",
    image: onDemand,
    stats: [
      { value: "10M+", label: "Orders Processed" },
      { value: "99.95%", label: "App Uptime" },
      { value: "3x", label: "Faster Delivery Time" },
    ],
  },
  solutions: {
    title: "On-Demand App Solutions",
    subtitle:
      "Custom-built platforms for delivery, mobility, home services, and beyond—tailored for speed and scale.",
    items: [
      {
        icon: <FaTruck />,
        title: "Food & Grocery Delivery",
        description:
          "Full-stack delivery platforms with real-time tracking, order scheduling, and driver management.",
      },
      {
        icon: <FaBiking />,
        title: "Ride-Hailing & Bike Sharing",
        description:
          "GPS-enabled ride-sharing apps with fare estimation, driver assignment, and live tracking.",
      },
      {
        icon: <FaTools />,
        title: "Home & Repair Services",
        description:
          "Let users instantly book electricians, plumbers, and other service pros via mobile.",
      },
      {
        icon: <FaMobileAlt />,
        title: "Mobile-First Booking Systems",
        description:
          "iOS and Android apps with smooth UI, fast checkout, and personalized recommendations.",
      },
      {
        icon: <FaMapMarkedAlt />,
        title: "Real-Time Tracking & ETA",
        description:
          "Integrated location services to monitor service providers and deliveries in real time.",
      },
      {
        icon: <FaLock />,
        title: "Secure Payments & Wallets",
        description:
          "PCI-DSS-compliant payment systems with support for cards, UPI, and e-wallets.",
      },
    ],
  },
  benefits: {
    title: "Why Choose Our On-Demand Solutions",
    subtitle:
      "Built for performance, our platforms offer flexibility, scalability, and unmatched user experience.",
    items: [
      {
        icon: <FaUserClock />,
        title: "Faster Time to Market",
        description:
          "Our modular approach lets you launch MVPs quickly and scale as demand grows.",
      },
      {
        icon: <FaMoneyCheckAlt />,
        title: "Revenue Optimization",
        description:
          "Maximize profits through smart pricing algorithms, upselling modules, and multi-vendor support.",
      },
      {
        icon: <FaUsers />,
        title: "User-Centric Experience",
        description: "Intuitive user interfaces",
      },
    ],
  },
};
