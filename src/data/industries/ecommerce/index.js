import {
  FaShoppingCart,
  FaChartLine,
  FaMobileAlt,
  FaWarehouse,
  FaLock,
  FaRocket,
  FaCogs,
  FaRegSmile,
  FaCreditCard,
  FaClipboardList,
} from "react-icons/fa";
import { ecommerce } from "../../../../public";

export const ecommerceContent = {
  hero: {
    badge: "ECOMMERCE SOLUTIONS",
    title: "Build High-Converting eCommerce Experiences",
    subtitle:
      "We design and develop tailored eCommerce platforms that drive engagement, increase conversions, and scale with your business.",
    primaryButtonText: "Explore eCommerce Services",
    secondaryButtonText: "Book a Free Demo",
    image: ecommerce,
    stats: [
      { value: "100K+", label: "Orders Managed" },
      { value: "99.9%", label: "Platform Uptime" },
      { value: "2x", label: "Avg. Conversion Rate" },
    ],
  },
  solutions: {
    title: "eCommerce Solutions",
    subtitle:
      "Robust and scalable platforms built for high-volume traffic, flexible product catalogs, and seamless checkouts.",
    items: [
      {
        icon: <FaShoppingCart />,
        title: "Multi-Vendor Marketplaces",
        description:
          "Enable sellers to manage their storefronts, products, and orders with intuitive dashboards.",
      },
      {
        icon: <FaChartLine />,
        title: "Sales & Analytics Dashboards",
        description:
          "Track revenue, user behavior, inventory, and performance through smart analytics tools.",
      },
      {
        icon: <FaMobileAlt />,
        title: "Mobile Commerce",
        description:
          "Fully responsive and app-based eCommerce experiences for Android and iOS.",
      },
      {
        icon: <FaWarehouse />,
        title: "Inventory & Order Management",
        description:
          "Automated inventory sync, stock alerts, and seamless order tracking and fulfillment systems.",
      },
      {
        icon: <FaLock />,
        title: "Secure Checkout Systems",
        description:
          "Support for cards, UPI, wallets, and BNPL—backed by enterprise-grade encryption.",
      },
      {
        icon: <FaRocket />,
        title: "Fast Performance & SEO",
        description:
          "Optimized for Core Web Vitals, lightning-fast load speeds, and SEO best practices.",
      },
    ],
  },
  benefits: {
    title: "Why Choose Our eCommerce Platforms",
    subtitle:
      "We help you deliver smooth customer journeys that boost brand loyalty and drive sales.",
    items: [
      {
        icon: <FaCogs />,
        title: "Fully Customizable",
        description:
          "Tailored to match your brand identity, workflows, and customer experience.",
      },
      {
        icon: <FaRegSmile />,
        title: "Improved Customer Satisfaction",
        description:
          "User-friendly navigation, personalized recommendations, and quick support lead to happier customers.",
      },
      {
        icon: <FaCreditCard />,
        title: "Payment Gateway Integrations",
        description:
          "Integrated with Stripe, Razorpay, PayPal, and more for global and local reach.",
      },
      {
        icon: <FaClipboardList />,
        title: "Seamless Order Lifecycle",
        description:
          "From browsing to checkout to delivery—we streamline every step of the shopping journey.",
      },
    ],
  },
};
