import {
  FaChartPie,
  FaWallet,
  FaLock,
  FaRobot,
  FaCreditCard,
  FaExchangeAlt,
  FaMobileAlt,
  FaBalanceScale,
  FaCoins,
} from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import { finance } from "../../../../public";

export const financeContent = {
  hero: {
    badge: "FINANCE TECHNOLOGY",
    title: "Empowering Financial Services Through Technology",
    subtitle:
      "We build secure, scalable, and innovative fintech solutions that streamline financial operations, enhance transparency, and foster trust.",
    primaryButtonText: "Explore Finance Solutions",
    secondaryButtonText: "Request a Demo",
    image: finance,
    stats: [
      { value: "99.99%", label: "Transaction Accuracy" },
      { value: "4x", label: "Faster Loan Processing" },
      { value: "90%", label: "Customer Retention" },
    ],
  },
  solutions: {
    title: "Finance & Fintech Solutions",
    subtitle:
      "From payment gateways to robo-advisors, our financial software empowers modern businesses and users.",
    items: [
      {
        icon: <FaWallet />,
        title: "Digital Wallets",
        description:
          "Build secure and user-friendly e-wallets with instant transactions and compliance-ready features.",
      },
      {
        icon: <FaLock />,
        title: "Fraud Detection & Risk Analytics",
        description:
          "AI-powered systems that monitor, detect, and prevent fraudulent transactions in real-time.",
      },
      {
        icon: <FaCreditCard />,
        title: "Payment Gateway Integration",
        description:
          "Integrate with Stripe, Razorpay, PayPal, and more for seamless online transactions.",
      },
      {
        icon: <FaRobot />,
        title: "Robo-Advisors",
        description:
          "AI-driven platforms offering automated investment strategies, portfolio rebalancing, and reporting.",
      },
      {
        icon: <FaExchangeAlt />,
        title: "Currency & Crypto Exchanges",
        description:
          "Build high-frequency, secure exchange platforms with multi-currency support and trading capabilities.",
      },
      {
        icon: <FaMobileAlt />,
        title: "Mobile Banking Apps",
        description:
          "Full-featured mobile apps for personal banking, lending, investments, and more.",
      },
    ],
  },
  benefits: {
    title: "Key Benefits for Financial Institutions",
    subtitle:
      "We provide robust fintech tools that improve efficiency, ensure security, and deliver customer satisfaction.",
    items: [
      {
        icon: <FaChartPie />,
        title: "Real-Time Financial Insights",
        description:
          "Dashboards and analytics tools to visualize financial health, user activity, and KPIs instantly.",
      },
      {
        icon: <FaBalanceScale />,
        title: "Regulatory Compliance",
        description:
          "Ensure adherence to financial regulations like PCI DSS, KYC, AML with built-in safeguards.",
      },
      {
        icon: <GiReceiveMoney />,
        title: "Automated Loan Processing",
        description:
          "AI and workflow automation to approve and disburse loans in minutes instead of days.",
      },
      {
        icon: <FaCoins />,
        title: "Cost-Efficiency",
        description:
          "Cut operational costs through automation and reduce manual errors across systems.",
      },
    ],
  },
};
