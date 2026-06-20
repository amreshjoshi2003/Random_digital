// app/healthcare/page.tsx
import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { healthcareContent } from "@/data/industries/healthcare/index";
import Link from "next/link";

export const metadata = {
  title: "Healthcare Technology Solutions | Radoms Digital",
  description:
    "Radoms Digital builds digital healthcare platforms — telehealth, EMR/EHR, hospital management, patient portals, remote monitoring, and secure integrations that improve patient outcomes and operational efficiency.",
  keywords: [
    "healthcare software development",
    "telehealth platform development",
    "EMR EHR software development",
    "hospital management system",
    "patient portal development",
    "remote patient monitoring solutions",
    "healthcare mobile app development",
    "HIPAA compliant software India",
    "clinical workflow automation",
    "medical appointment scheduling software",
    "telemedicine app development",
    "healthcare analytics and reporting",
    "medical device integration",
    "healthcare interoperability FHIR HL7",
    "secure healthcare data integrations",
    "digital health transformation",
    "patient engagement platforms",
    "healthcare SaaS solutions",
    "e-prescription systems",
    "telehealth video consultation solutions"
  ],
  openGraph: {
    title: "Healthcare Technology Solutions | Radoms Digital",
    description:
      "We deliver telehealth, EMR/EHR, hospital management and patient engagement platforms built for privacy, security, and scale.",
    url: "https://www.radomsdigital.com/healthcare",
    type: "website",
    siteName: "Radoms Digital",
    images: [
      {
        url: "https://www.radomsdigital.com/images/healthcare-og.png",
        width: 1200,
        height: 630,
        alt: "Radoms Digital Healthcare Solutions",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthcare Technology Solutions | Radoms Digital",
    description:
      "Telehealth, EMR/EHR, hospital management, and patient portals — secure, scalable healthcare software by Radoms Digital.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/healthcare-og.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/healthcare",
  },
};

/* JSON-LD structured data for better SERP coverage */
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
  "@id": "https://www.radomsdigital.com/healthcare",
  url: "https://www.radomsdigital.com/healthcare",
  name: "Healthcare Solutions | Radoms Digital",
  description:
    "Telehealth, EMR/EHR, hospital management, patient portals and remote monitoring solutions for healthcare providers and enterprises.",
  inLanguage: "en-US",
  isPartOf: { "@type": "WebSite", url: "https://www.radomsdigital.com" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Healthcare Technology Solutions",
  provider: { "@type": "Organization", name: "Radoms Digital", url: "https://www.radomsdigital.com" },
  description:
    "Custom healthcare platforms: telemedicine, EHR/EMR, hospital management, remote patient monitoring, clinical workflows and integrations.",
  areaServed: { "@type": "Country", name: "IN" },
  offers: { "@type": "Offer", price: "Custom Quote", priceCurrency: "INR", url: "https://www.radomsdigital.com/healthcare" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.radomsdigital.com" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.radomsdigital.com/industries" },
    { "@type": "ListItem", position: 3, name: "Healthcare", item: "https://www.radomsdigital.com/healthcare" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do you build HIPAA-compliant telehealth platforms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we design telehealth and patient-data systems with privacy-by-design, secure data storage, encryption, audit logs and compliance controls. We advise on local regulatory requirements and help implement necessary safeguards.",
      },
    },
    {
      "@type": "Question",
      name: "Can you integrate with hospital systems (HL7 / FHIR)?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we build secure integrations with EHR/EMR systems using FHIR, HL7 and custom API adapters to synchronize clinical data, appointments, and billing information.",
      },
    },
    {
      "@type": "Question",
      name: "Do you deliver mobile apps and device integrations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build responsive web platforms, native mobile apps and integrate with medical devices / remote monitoring tools using secure SDKs and APIs.",
      },
    },
  ],
};

export default function HealthcareSolutions() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="pt-28 pb-16 bg-gradient-to-r from-cyan-900 via-cyan-800 to-cyan-900 text-white">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Comprehensive <span className="text-teal-200">Healthcare Technology</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl max-w-3xl mx-auto text-cyan-100">
            Telehealth, EMR/EHR, hospital management, patient portals and remote monitoring — secure, scalable solutions that improve outcomes and streamline operations.
          </p>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="py-16 bg-white" aria-labelledby="solutions-heading">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 id="solutions-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            Our Healthcare Solutions
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            We build secure digital platforms tailored for providers, payers, and medtech businesses.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {healthcareContent.solutions.items.map((solution, idx) => (
              <article key={idx} className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm">
                <div className="text-3xl text-teal-600 mb-4">{solution.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{solution.title}</h3>
                <p className="text-gray-700 text-sm">{solution.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-gray-50" aria-labelledby="benefits-heading">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            Benefits for Healthcare Organizations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {healthcareContent.benefits.items.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                <div className="text-2xl text-teal-600">{benefit.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
                  <p className="text-gray-700 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-cyan-700 via-cyan-800 to-cyan-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h3 className="text-2xl sm:text-3xl font-bold">Ready to modernize care delivery?</h3>
          <p className="mt-3 text-cyan-100">Book a consultation — we’ll evaluate clinical workflows and propose a secure, phased roadmap.</p>
          <Link href="/contact" className="inline-block mt-6 bg-white text-cyan-800 px-6 py-3 rounded-md font-semibold shadow">
            Schedule a Consultation
          </Link>
        </div>
      </section>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
