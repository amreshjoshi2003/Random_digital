
import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { onDemandContent } from "@/data/industries/ondemand";
import Link from "next/link";

export const metadata = {
  title: "On-Demand App Development | Delivery, Mobility & Home Services — Radoms Digital",
  description:
    "We build real-time on-demand apps for delivery, mobility, home services and marketplaces. Scalable platforms, reliable dispatch, routing, payments and merchant tools to launch fast and operate at scale.",
  keywords: [
    "on-demand app development",
    "on demand delivery app development",
    "on demand marketplace platform",
    "gig economy app development",
    "real-time dispatch and routing",
    "ride hailing app development",
    "home services app development",
    "on demand logistics software",
    "multi-vendor marketplace apps",
    "subscription and recurring services",
    "in-app payments for on-demand apps",
    "geolocation and tracking apps",
    "driver/worker onboarding platform",
    "scalable microservices for on-demand",
    "push notifications and real-time updates"
  ],
  openGraph: {
    title: "On-Demand App Development | Delivery, Mobility & Home Services — Radoms Digital",
    description:
      "Real-time on-demand app development for delivery, mobility, and home services. Dispatch, routing, payments, and merchant tooling built to scale.",
    url: "https://www.radomsdigital.com/ondemand",
    type: "website",
    siteName: "Radoms Digital",
    images: [
      {
        url: "https://www.radomsdigital.com/images/ondemand-og.png",
        width: 1200,
        height: 630,
        alt: "On-Demand App Development — Radoms Digital",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "On-Demand App Development — Radoms Digital",
    description:
      "We create on-demand apps for delivery, mobility, home services, and marketplaces with realtime dispatch, payments, and merchant dashboards.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/ondemand-og.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/ondemand",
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
  "@id": "https://www.radomsdigital.com/ondemand",
  url: "https://www.radomsdigital.com/ondemand",
  name: "On-Demand App Development | Radoms Digital",
  description:
    "On-demand app development for delivery, mobility, home services and marketplaces—dispatch, routing, payments and merchant tools built for reliability and scale.",
  inLanguage: "en-US",
  isPartOf: { "@type": "WebSite", url: "https://www.radomsdigital.com" },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "On-Demand App Development",
  provider: { "@type": "Organization", name: "Radoms Digital", url: "https://www.radomsdigital.com" },
  description:
    "Real-time on-demand platforms: delivery apps, ride-hailing, home-services marketplaces, dispatch & routing systems, driver/worker onboarding, merchant dashboards and payments.",
  areaServed: { "@type": "Country", name: "IN" },
  offers: { "@type": "Offer", price: "Custom Quote", priceCurrency: "INR", url: "https://www.radomsdigital.com/ondemand" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.radomsdigital.com" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.radomsdigital.com/industries" },
    { "@type": "ListItem", position: 3, name: "On-Demand", item: "https://www.radomsdigital.com/ondemand" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does it take to build an on-demand app?",
      acceptedAnswer: {
        "@type": "Answer",
        text:  "Timelines vary by scope. A focused MVP with core booking, dispatch, and payments can be delivered in 8–12 weeks. Full-featured platforms with multi-vendor support, advanced routing, and analytics generally take 3–6 months.",
      },
    },
    {
      "@type": "Question",
      name: "Do you support real-time location tracking and routing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — we integrate real-time geolocation, optimized routing, ETA prediction, and fleet management for reliable delivery and mobility experiences.",
      },
    },
    {
      "@type": "Question",
      name: "Can you integrate payments and merchant dashboards?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. We build PCI-compliant payment integrations, onboarding flows for merchants/workers, reconciliation dashboards and settlement automation.",
      },
    },
  ],
};


const OnDemandPage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
    
      <header className="pt-24 pb-16 bg-white">
        <div className="container mx-auto px-6 max-w-6xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Powering the Future of the <span className="text-green-600">On-Demand Economy</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto">
            Scalable, real-time platforms for delivery, mobility, home services and marketplaces — with reliable dispatch, routing, payments and merchant tooling.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/contact"
              className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-semibold shadow"
              aria-label="Contact Radoms Digital about On-Demand solutions"
            >
              Get a Project Estimate
            </Link>
            <Link
              href="/case-studies"
              className="inline-block bg-transparent border border-green-600 text-green-600 px-6 py-3 rounded-md font-medium hover:bg-green-50 transition"
              aria-label="View Radoms Digital case studies"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </header>

    
      <section className="py-16 bg-gray-50" aria-labelledby="solutions-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="solutions-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            On-Demand Solutions We Build
          </h2>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10">
            Delivery apps, ride-hailing, home services marketplaces, logistics orchestration and driver apps — built for scale and reliability.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {onDemandContent.solutions.items.map((s, i) => (
              <article key={i} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
                <div className="text-3xl text-green-600 mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-700 text-sm">{s.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-white" aria-labelledby="benefits-heading">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-6">
            Why Choose Our On-Demand Platform
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {onDemandContent.benefits.items.map((b, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-gray-50 p-6 rounded-lg border border-gray-100">
                <div className="text-2xl text-green-600">{b.icon}</div>
                <div>
                  <h4 className="font-semibold text-gray-900">{b.title}</h4>
                  <p className="text-gray-700 text-sm">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-16 bg-gradient-to-r from-green-600 via-green-500 to-green-600 text-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h3 className="text-2xl sm:text-3xl font-bold">Launch an on-demand product that scales</h3>
          <p className="mt-3 text-green-100">Talk to our on-demand platform experts — we&apos;ll map your product to a realistic roadmap and build a deployable MVP.</p>
          <Link
            href="/contact"
            className="inline-block mt-6 bg-white text-green-600 px-6 py-3 rounded-md font-semibold shadow"
            aria-label="Contact Radoms Digital"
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

export default OnDemandPage;
