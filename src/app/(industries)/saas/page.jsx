// app/saas/page.tsx
import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { saasContent } from "@/data/industries/saas";
import Link from "next/link";

export const metadata = {
  title: "Scalable SaaS Platforms for Modern Businesses | Radoms Digital",
  description:
    "We help businesses build, scale, and maintain cloud-native SaaS platforms with seamless UX, robust security, and rapid deployment capabilities — from MVP to enterprise-grade products.",
  keywords: [
    "saas product development company",
    "saas platform development",
    "build saas product india",
    "cloud native saas architecture",
    "saas mvp development",
    "multi-tenant saas development",
    "saas devops and ci cd",
    "subscription billing integration",
    "saas security best practices",
    "scalable backend for saas",
    "saas user onboarding optimization",
    "product-led-growth saas",
    "saas performance optimisation",
    "saas analytics and telemetry",
    "api-first saas development"
  ],
  openGraph: {
    title: "Scalable SaaS Platforms for Modern Businesses | Radoms Digital",
    description:
      "Cloud-native SaaS engineering: MVPs, multi-tenant platforms, subscription billing, CI/CD, observability and security for fast-growing products.",
    url: "https://www.radomsdigital.com/saas",
    type: "website",
    siteName: "Radoms Digital",
    locale: "en_US",
    images: [
      {
        url: "https://www.radomsdigital.com/images/saas-og.png",
        width: 1200,
        height: 630,
        alt: "Radoms Digital — SaaS Platform Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scalable SaaS Platforms for Modern Businesses | Radoms Digital",
    description:
      "We build SaaS products that scale—MVPs to enterprise platforms with secure multi-tenant architecture and observability.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/saas-og.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/saas",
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
    "https://www.facebook.com/radomsdigital",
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
  "@id": "https://www.radomsdigital.com/saas",
  url: "https://www.radomsdigital.com/saas",
  name: "SaaS Product Development | Radoms Digital",
  description:
    "SaaS product engineering: MVPs, multi-tenant platforms, subscription billing integration, observability, security and scaling for cloud-native products.",
  inLanguage: "en-US",
  isPartOf: { "@type": "WebSite", url: "https://www.radomsdigital.com" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SaaS Product Development",
  provider: { "@type": "Organization", name: "Radoms Digital", url: "https://www.radomsdigital.com" },
  description:
    "End-to-end SaaS engineering: discovery, MVP, multi-tenant architecture, subscription billing, CI/CD, monitoring and security for B2B and B2C products.",
  areaServed: { "@type": "Country", name: "IN" },
  offers: { "@type": "Offer", price: "Custom Quote", priceCurrency: "INR", url: "https://www.radomsdigital.com/saas" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.radomsdigital.com" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.radomsdigital.com/industries" },
    { "@type": "ListItem", position: 3, name: "SaaS", item: "https://www.radomsdigital.com/saas" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does it take to build a SaaS MVP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Typical MVP timelines vary by scope. A focused SaaS MVP (core user flows + basic admin) can be delivered in 6–12 weeks. More advanced feature sets and integrations generally take 3–6 months.",
      },
    },
    {
      "@type": "Question",
      name: "Do you build multi-tenant SaaS platforms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we design multi-tenant architectures using best practices for isolation, scaling and cost efficiency, and can advise on tenant models (single vs shared resources).",
      },
    },
    {
      "@type": "Question",
      name: "Can you help with subscription billing and payment integrations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We integrate subscription billing providers, in-house billing engines, handle proration, trials and support common payment gateways for global and local payments.",
      },
    },
  ],
};


const SaasPage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      
      <header className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Scalable SaaS Platforms for <span className="text-purple-600">Modern Businesses</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto">
            We build cloud-native SaaS products — from MVPs to enterprise-grade platforms — focused on security, reliability, and rapid iteration.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/contact"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md font-semibold shadow"
              aria-label="Contact Radoms Digital about SaaS development"
            >
              Get a Free Consultation
            </Link>
            <Link
              href="/case-studies"
              className="inline-block bg-transparent border border-purple-600 text-purple-600 px-6 py-3 rounded-md font-medium hover:bg-purple-50 transition"
              aria-label="View SaaS case studies"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </header>

   
      <section className="py-16 bg-gray-50" aria-labelledby="saas-solutions-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="saas-solutions-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            SaaS Solutions We Build
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            Product engineering, multi-tenant architecture, billing, security, observability and growth-focused feature builds.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {saasContent.solutions.items.map((s, i) => (
              <article key={i} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                <div className="text-3xl text-purple-600 mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-700 text-sm">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

    
      <section className="py-16 bg-white" aria-labelledby="saas-benefits-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="saas-benefits-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            Why Choose Our SaaS Engineering Team
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {saasContent.benefits.items.map((b, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="text-2xl text-purple-600">{b.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{b.title}</h4>
                  <p className="text-gray-700 text-sm">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-2xl sm:text-3xl font-bold">Ready to build a SaaS product that scales?</h3>
          <p className="mt-3 text-purple-100">Talk to our product engineers — we’ll provide a practical roadmap and a clear cost estimate.</p>
          <Link
            href="/contact"
            className="inline-block mt-6 bg-white text-purple-600 px-6 py-3 rounded-md font-semibold shadow"
            aria-label="Contact Radoms Digital for SaaS development"
          >
            Schedule a Free Consultation
          </Link>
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

export default SaasPage;
