import {
  FaTruck,
  FaWarehouse,
  FaMapMarkedAlt,
  FaChartBar,
  FaClock,
  FaCogs,
  FaSatellite,
  FaBoxes,
  FaRoute,
  FaShieldAlt,
} from "react-icons/fa";
import { logistics } from "../../../../public";

export const logisticsContent = {
  hero: {
    badge: "LOGISTICS SOLUTIONS",
    title: "Streamlining Logistics Through Smart Technology",
    subtitle:
      "We empower logistics businesses with end-to-end digital solutions to optimize delivery, inventory, and fleet operations.",
    primaryButtonText: "Explore Logistics Solutions",
    primaryButtonLink: "/logistics/solutions",
    secondaryButtonText: "Book a Demo",
    secondaryButtonLink: "/contact",
    image: logistics,
    stats: [
      { value: "95%", label: "On-Time Delivery Rate" },
      { value: "30%", label: "Reduced Operational Costs" },
      { value: "50K+", label: "Shipments Tracked" },
    ],
  },
  solutions: {
    title: "Logistics Solutions",
    subtitle:
      "From real-time tracking to smart inventory systems, we build logistics platforms that drive speed and transparency.",
    items: [
      {
        icon: <FaTruck />,
        title: "Fleet Management",
        description:
          "Monitor and manage vehicles in real time with GPS integration, fuel tracking, and driver behavior insights.",
      },
      {
        icon: <FaWarehouse />,
        title: "Warehouse Automation",
        description:
          "Optimize storage, picking, and dispatch with smart warehouse control systems and robotics integration.",
      },
      {
        icon: <FaMapMarkedAlt />,
        title: "Route Optimization",
        description:
          "Intelligent route planning for faster deliveries, reduced fuel use, and lower carbon footprint.",
      },
      {
        icon: <FaBoxes />,
        title: "Inventory Management",
        description:
          "Real-time inventory updates, reorder alerts, and seamless SKU management across multiple warehouses.",
      },
      {
        icon: <FaChartBar />,
        title: "Data & Analytics Dashboards",
        description:
          "Gain deep insights into delivery performance, costs, delays, and efficiency across the supply chain.",
      },
      {
        icon: <FaShieldAlt />,
        title: "Secure & Scalable Architecture",
        description:
          "Cloud-native systems built for scale, resilience, and compliance with logistics regulations.",
      },
    ],
  },
  benefits: {
    title: "Why Logistics Businesses Choose Us",
    subtitle:
      "We help you increase transparency, reduce delivery times, and maximize operational efficiency.",
    items: [
      {
        icon: <FaCogs />,
        title: "Automated Operations",
        description:
          "Minimize manual tasks with smart automation in dispatch, inventory, and vehicle scheduling.",
      },
      {
        icon: <FaSatellite />,
        title: "Real-Time Tracking",
        description:
          "Track every shipment, vehicle, and inventory movement with precision and live data.",
      },
      {
        icon: <FaClock />,
        title: "Faster Turnaround",
        description:
          "Shorten delivery cycles and achieve quicker pickups and drop-offs with optimized workflows.",
      },
      {
        icon: <FaRoute />,
        title: "Smarter Delivery Networks",
        description:
          "Scale efficiently with last-mile delivery, reverse logistics, and multi-modal transport integration.",
      },
    ],
  },
};
