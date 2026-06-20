import { financeContent } from "@/data/industries/finance/index";
import Image from "next/image";
import Link from "next/link";
import { FaChartPie, FaWallet, FaLock, FaRobot, FaCreditCard, FaExchangeAlt } from "react-icons/fa";

export const metadata = {
  title: "Commerce & Fintech Solutions | Radoms Digital",
  description:
    "Commerce-focused fintech: payment gateways, merchant onboarding, BNPL, subscription billing, fraud prevention, and merchant dashboards to boost conversions and reduce risk.",
  keywords: [
    "commerce fintech solutions" ,
    "payment gateway integration" ,
    "merchant onboarding platform" ,
    "BNPL integration",
    "subscription billing software" ,
    "ecommerce payments",
    "fraud detection for merchants",
    "POS integration for retailers",
    "merchant dashboard analytics",
    "payments reconciliation",
    "payment security PCI DSS",
    "instant settlements for merchants",
    "payment orchestration",
    "recurring payments management",
    "checkout optimization for ecommerce"
  ],
  openGraph: {
    title: "Commerce & Fintech Solutions | Radoms Digital",
    description:
      "Commerce-focused fintech: payment gateways, merchant onboarding, BNPL, subscription billing, fraud prevention, and merchant dashboards to boost conversions and reduce risk.",
    url: "https://www.radomsdigital.com/finance",
    type: "website",
  },
};

export default function FinanceSolutions() {
  const commerceFeatures = [
    {
      icon: <FaCreditCard />,
      title: "Payment Gateway Integration",
      description:
        "Seamless integration with UPI, cards, wallets, netbanking, and international payment providers with PCI-compliant flows.",
    },
    {
      icon: <FaExchangeAlt />,
      title: "Payment Orchestration & Routing",
      description:
        "Intelligent routing across processors for higher acceptance rates and failover to alternative gateways to reduce drop-offs.",
    },
    {
      icon: <FaWallet />,
      title: "Buy Now Pay Later (BNPL)",
      description:
        "BNPL modules to increase average order value (AOV) and conversion by offering flexible checkout financing.",
    },
    {
      icon: <FaRobot />,
      title: "Fraud Detection & Risk Automation",
      description:
        "Machine-learning-driven fraud scoring and rules engine to stop chargebacks and fraudulent transactions in real-time.",
    },
    {
      icon: <FaChartPie />,
      title: "Merchant Dashboard & Insights",
      description:
        "Realtime reconciliation, settlement tracking, and conversion analytics tailored for merchants and marketplaces.",
    },
    {
      icon: <FaLock />,
      title: "Subscription & Recurring Billing",
      description:
        "Robust subscription management with proration, trials, and retention workflows designed for SaaS and recurring commerce.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      <section className="pt-28 pb-20 relative overflow-hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-4 relative z-10 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight text-white">
              Commerce-first <span className="text-blue-400">Fintech Solutions</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-300">
              Payments, merchant tools, subscriptions and fraud protection built for eCommerce brands, marketplaces, and retail—designed to increase conversions and lower risk.
            </p>
          </div>

          <div className="flex justify-center mt-6">
            <Link
              href="/contact"
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-md shadow"
            >
              Talk to a Commerce Expert
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-16 bg-white text-gray-900">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Finance & Commerce Solutions</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              End-to-end fintech infrastructure for merchants — from checkout optimization to settlement and analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {financeContent.solutions.items.map((solution, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:border-blue-300 transition-all">
                <div className="text-blue-600 text-3xl mb-4">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{solution.title}</h3>
                <p className="text-gray-700 text-sm sm:text-base">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white text-gray-900">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Commerce & Payments</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Features designed specifically for merchants, marketplaces and subscription businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
            {commerceFeatures.map((f, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <div className="text-blue-600 text-3xl mb-4">{f.icon}</div>
                <h4 className="font-semibold text-lg mb-2">{f.title}</h4>
                <p className="text-gray-700 text-sm">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Key Benefits for Merchants & Marketplaces</h2>
            <p className="text-gray-300 text-base sm:text-lg">
              Convert more buyers, reduce fraud, and streamline settlement and reconciliation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-12">
            {financeContent.benefits.items.map((benefit, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-start bg-gray-800 p-6 rounded-xl shadow-md">
                <div className="text-blue-400 text-2xl mr-0 sm:mr-4 mb-2 sm:mb-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-white">{benefit.title}</h3>
                  <p className="text-gray-300 text-sm sm:text-base">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-16 bg-gradient-to-b from-white via-gray-100 to-white text-gray-900">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Our Impact in Numbers</h2>
            <p className="text-gray-700 text-base sm:text-lg">
              See merchant-focused results delivered for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {financeContent.hero.stats.map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
                <div className="text-blue-600 text-3xl sm:text-4xl font-bold mb-2">{stat.value}</div>
                <p className="text-gray-700 text-sm sm:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 text-white">
        <div className="container mx-auto px-4 max-w-screen-xl">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to power commerce growth?</h2>
            <p className="mb-8 text-gray-100 text-base sm:text-lg">
              Book a demo to see how our commerce-first fintech stack can improve checkout conversions, reduce fraud, and speed settlements.
            </p>
            <Link href="/contact" className="bg-white text-blue-700 px-6 sm:px-8 py-3 rounded-md font-medium hover:bg-blue-100 transition-colors inline-block shadow-md text-sm sm:text-base">
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
