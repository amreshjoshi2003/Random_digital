import {
  FaNetworkWired,
  FaMicrochip,
  FaWifi,
  FaCogs,
  FaChartLine,
  FaShieldAlt,
} from "react-icons/fa";

export const features = [
  {
    icon: <FaNetworkWired className="h-8 w-8" />,
    title: "Device Connectivity",
    description:
      "Seamless communication between physical devices using secure and efficient protocols.",
  },
  {
    icon: <FaMicrochip className="h-8 w-8" />,
    title: "Embedded Systems",
    description:
      "Integration of sensors, actuators, and embedded processors into real-world environments.",
  },
  {
    icon: <FaWifi className="h-8 w-8" />,
    title: "Real-Time Data Exchange",
    description:
      "Enable instant data collection, processing, and response through connected ecosystems.",
  },
];

export const useCases = [
  {
    icon: <FaCogs className="h-6 w-6" />,
    title: "Smart Manufacturing",
    description:
      "IoT devices monitor and automate factory processes, improving efficiency and reducing downtime.",
  },
  {
    icon: <FaShieldAlt className="h-6 w-6" />,
    title: "Smart Security",
    description:
      "Home and enterprise security systems powered by connected sensors and cameras.",
  },
  {
    icon: <FaChartLine className="h-6 w-6" />,
    title: "Predictive Maintenance",
    description:
      "Monitor equipment health and prevent failures using real-time sensor data.",
  },
];

export const services = [
  {
    icon: <FaMicrochip className="h-10 w-10" />,
    title: "IoT Hardware Integration",
    description:
      "Custom solutions for integrating sensors, microcontrollers, and edge devices.",
    features: [
      "Sensor Configuration",
      "Edge Device Management",
      "Low-Power Design",
      "Hardware-Software Interface",
    ],
  },
  {
    icon: <FaNetworkWired className="h-10 w-10" />,
    title: "Connectivity Solutions",
    description:
      "Robust networking for data exchange between IoT devices and cloud services.",
    features: [
      "Protocol Optimization",
      "Secure Communications",
      "Low-Latency Networks",
      "5G/LoRaWAN Integration",
    ],
  },
  {
    icon: <FaChartLine className="h-10 w-10" />,
    title: "IoT Analytics & Dashboards",
    description:
      "Real-time data insights through intuitive dashboards and predictive analytics.",
    features: [
      "Custom Dashboard Development",
      "Anomaly Detection",
      "Data Visualization",
      "ML-Based Forecasting",
    ],
  },
];
