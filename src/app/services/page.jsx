import React from "react";
import HeroWithFeatures from "@/components/servicenewpage/HeroWithFeatures";
import ServicesPrice from "@/components/servicenewpage/ServicesPrice";
import Expertise from "@/components/servicenewpage/Expertise";
import TechnologyStack from "@/components/servicenewpage/TechnologyStack";
import ContactForm from "@/components/contactComp/contact-form";

// ✅ Enable static rendering
export const dynamic = "force-static";

// ✅ Metadata for SEO & social sharing
export const metadata = {
  title: "Software Development & IT Solutions Company | Radoms Digital",
  description:
    "Radoms Digital is a leading software development and IT solutions company delivering custom web, mobile, AI, and automation services for global businesses.",
  keywords:
    "software development company, IT solutions, AI development, web development, mobile app development, automation services, Radoms Digital, IT consulting, digital transformation, software engineering, enterprise software, custom software development",
  openGraph: {
    title: "Software Development & IT Solutions | Radoms Digital",
    description:
      "Partner with Radoms Digital for end-to-end software, AI, and IT solutions. Build scalable apps, automate workflows, and drive digital transformation.",
    url: "https://www.radomsdigital.com/services",
    type: "website",
    images: [
      {
        url: "https://www.radomsdigital.com/images/services-banner.webp",
        width: 1200,
        height: 630,
        alt: "Software Development and IT Services - Radoms Digital",
      },
    ],
    siteName: "Radoms Digital",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital | Software & IT Services",
    description:
      "Discover Radoms Digital’s expert software, AI, and IT development services to power your digital growth.",
    images: ["https://www.radomsdigital.com/images/services-banner.webp"],
    site: "@RadomsDigital",
    creator: "@RadomsDigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/services",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// ✅ Define JSON-LD Structured Data function
const getJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Radoms Digital Pvt Ltd",
  url: "https://www.radomsdigital.com",
  logo: "https://www.radomsdigital.com/images/radoms-logo.webp",
  sameAs: [
    "https://www.linkedin.com/company/radomsdigital/",
    "https://twitter.com/RadomsDigital",
    "https://www.facebook.com/RadomsDigital",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-94157-70571",
    contactType: "customer service",
    areaServed: ["IN", "US", "UK", "CA", "AU"],
    availableLanguage: ["English"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software & Digital Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Custom Software Development" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "AI & Automation Solutions" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Web & Mobile App Development" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "IT Consulting & Support" },
      },
    ],
  },
});

const Page = () => {
  return (
    <main>
      <HeroWithFeatures />
      <ContactForm />
      <ServicesPrice />
      <Expertise />
      <TechnologyStack />

      {/* ✅ Inject JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getJsonLd()),
        }}
      />
    </main>
  );
};

export default Page;
