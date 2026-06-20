// app/finance/page.tsx
import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { financeContent } from "@/data/industries/finance";

export const metadata = {
  title: "Empowering Financial Services Through Technology | Radoms Digital",
  description:
    "Radoms Digital builds secure, scalable fintech solutions — from payment gateways and transaction orchestration to robo-advisors and treasury automation — helping financial institutions and fintechs reduce risk and accelerate product velocity.",
  keywords: [
    "fintech solutions",
    "payment gateway integration",
    "digital banking solutions",
    "robo-advisor development",
    "fraud detection for finance",
    "payment orchestration",
    "open banking APIs",
    "payments reconciliation software",
    "wallet and prepaid solutions",
    "loan origination system development",
    "KYC & AML automation",
    "treasury and settlement systems",
    "core banking integrations",
    "banking mobile app development",
    "investment platform development"
  ],
  openGraph: {
    title: "Empowering Financial Services Through Technology | Radoms Digital",
    description:
      "Secure, scalable fintech: payment gateways, robo-advisors, KYC automation, and treasury solutions that streamline operations and improve user trust.",
    url: "https://www.radomsdigital.com/finance",
    type: "website",
    siteName: "Radoms Digital",
    images: [
      {
        url: "https://www.radomsdigital.com/images/finance-og.png",
        width: 1200,
        height: 630,
        alt: "Radoms Digital - Finance Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Empowering Financial Services Through Technology | Radoms Digital",
    description:
      "Fintech engineering: payment gateways, risk automation, robo-advisors and core integrations for banks and fintechs.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/finance-og.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/finance",
  },
};


const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Radoms Digital",
  url: "https://www.radomsdigital.com",
  logo: "https://www.radomsdigital.com/images/logo-big.png",
  sameAs: [
    "https://www.linkedin.com/company/radoms-digital/",
    "https://twitter.com/radomsdigital",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-94157-70571",
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      email: "info@radomsdigital.com",
    },
  ],
};

const webpageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.radomsdigital.com/finance",
  url: "https://www.radomsdigital.com/finance",
  name: "Finance Solutions | Radoms Digital",
  description:
    "Fintech software & services: payments, risk automation, robo-advisors, treasury workflows, and integrations for banks, NBFCs, and payment providers.",
  inLanguage: "en-US",
  isPartOf: { "@type": "WebSite", url: "https://www.radomsdigital.com" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Fintech & Financial Services Engineering",
  provider: { "@type": "Organization", name: "Radoms Digital", url: "https://www.radomsdigital.com" },
  description:
    "Payment gateway integration, payment orchestration, KYC/AML automation, robo-advisors, wallet solutions, and core banking integrations.",
  areaServed: { "@type": "Country", name: "IN" },
  offers: { "@type": "Offer", price: "Custom Quote", priceCurrency: "INR", url: "https://www.radomsdigital.com/finance" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.radomsdigital.com" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.radomsdigital.com/industries" },
    { "@type": "ListItem", position: 3, name: "Finance", item: "https://www.radomsdigital.com/finance" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What fintech products do you build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build payment gateways, payment orchestration systems, wallet and prepaid solutions, robo-advisors, loan origination systems, and treasury/settlement workflows.",
      },
    },
    {
      "@type": "Question",
      name: "How do you ensure payment security and compliance?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We follow PCI-DSS best practices for payments, secure key management, end-to-end encryption, and integrate KYC/AML tooling for regulatory compliance.",
      },
    },
    {
      "@type": "Question",
      name: "Can you integrate with existing core banking or payment providers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we integrate with core banking systems, acquiring processors, gateways, and third-party fraud/KYC providers using secure API integrations and middleware adapters.",
      },
    },
  ],
};

const FinancePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
     
      <header aria-labelledby="finance-hero-title" className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white py-24">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h1 id="finance-hero-title" className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Empowering Financial Services Through Technology
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto">
            Secure, scalable fintech solutions — payments, risk automation, robo-advisors and core integrations that reduce friction and unlock new revenue streams.
          </p>
        </div>
      </header>

      
      <section className="py-16 bg-white" aria-labelledby="solutions-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="solutions-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">Our Fintech Solutions</h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            From payment gateways to robo-advisors and treasury automation — we help banks, NBFCs, payment providers and fintech startups launch secure products fast.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {financeContent.solutions.items.map((s, i) => (
              <article key={i} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                <div className="text-3xl text-blue-600 mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-700 text-sm">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gray-50" aria-labelledby="benefits-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">Why Financial Teams Trust Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {financeContent.benefits.items.map((b, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                <div className="text-2xl text-blue-600">{b.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{b.title}</h4>
                  <p className="text-gray-700 text-sm">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-white" aria-labelledby="stats-heading">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h2 id="stats-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Impact & Metrics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {financeContent.hero.stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <div className="text-3xl font-extrabold text-blue-600">{stat.value}</div>
                <p className="text-gray-700 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gradient-to-r from-blue-800 via-blue-700 to-blue-800 text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-2xl font-bold">Ready to build secure, revenue-driving fintech products?</h3>
          <p className="mt-3 text-blue-100">Schedule a conversation with our fintech engineers — we’ll audit your needs and propose a pragmatic roadmap.</p>
          <a href="/contact" className="inline-block mt-6 bg-white text-blue-800 px-6 py-3 rounded-md font-semibold shadow">Schedule a Consultation</a>
        </div>
      </section>

    
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
};

export default FinancePage;
