
import Image from "next/image";
import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { educationContent } from "@/data/industries/education";

export const metadata = {
  title: "Smart Education Technology & LMS Solutions | Radoms Digital",
  description:
    "Radoms Digital builds custom eLearning platforms, LMS systems, virtual classrooms, school management software and AI-driven learning tools for schools, universities, edtech startups and enterprises.",
  keywords: [
    "education technology solutions",
    "eLearning platform development",
    "LMS development company",
    "virtual classroom development",
    "school management software development",
    "university ERP development",
    "edtech app development services",
    "AI in education platforms",
    "adaptive learning platform development",
    "custom education software development",
    "mobile learning app development",
    "student performance analytics systems",
    "corporate training platform development",
    "online course platform development",
    "remote learning solutions",
    "education content management system",
    "learning management system India",
    "edtech product engineering",
    "custom LMS integrations",
    "secure assessment and proctoring systems"
  ],
  openGraph: {
    title: "Smart Education Technology & LMS Solutions | Radoms Digital",
    description:
      "Custom eLearning, LMS, virtual classrooms and school management systems built to engage learners, simplify administration and scale with data-driven insights.",
    url: "https://www.radomsdigital.com/education",
    siteName: "Radoms Digital",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.radomsdigital.com/images/education-og.png",
        width: 1200,
        height: 630,
        alt: "Radoms Digital — Education Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smart Education Technology & LMS Solutions | Radoms Digital",
    description:
      "We deliver LMS, virtual classrooms, school ERP, and edtech apps to modernize teaching and training — built for results and scale.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/education-og.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/education",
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
  "@id": "https://www.radomsdigital.com/education",
  url: "https://www.radomsdigital.com/education",
  name: "Education Technology | Radoms Digital",
  description:
    "Education technology solutions: LMS, virtual classroom, school management, adaptive learning and AI-driven analytics for institutions and edtech startups.",
  inLanguage: "en-US",
  isPartOf: {
    "@type": "WebSite",
    url: "https://www.radomsdigital.com",
    name: "Radoms Digital",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.radomsdigital.com" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://www.radomsdigital.com/industries" },
    { "@type": "ListItem", position: 3, name: "Education", item: "https://www.radomsdigital.com/education" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How long does it take to build an LMS or eLearning platform?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Typical timelines vary by scope. A focused MVP (core learner flows + admin) can be delivered in 8–12 weeks. Full-featured platforms—integrating assessments, analytics and single sign-on—usually take 3–6 months.",
      },
    },
    {
      "@type": "Question",
      name: "Do you build mobile apps as well as web platforms?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We deliver responsive web platforms, Progressive Web Apps (PWA) and native/hybrid mobile applications for Android and iOS depending on client needs and budget.",
      },
    },
    {
      "@type": "Question",
      name: "Can you integrate with third-party LMS, payment gateways or SIS systems?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Our teams integrate with Student Information Systems (SIS), payment gateways, SSO providers, proctoring tools and content management systems via secure APIs.",
      },
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Education Technology Solutions",
  provider: {
    "@type": "Organization",
    name: "Radoms Digital",
    url: "https://www.radomsdigital.com",
  },
  description:
    "Custom LMS development, virtual classroom systems, school management ERP, adaptive learning platforms, mobile learning apps, and analytics solutions for education.",
  areaServed: { "@type": "Country", name: "IN" },
  offers: { "@type": "Offer", price: "Custom Quote", priceCurrency: "INR", url: "https://www.radomsdigital.com/education" },
};

const EducationPage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <header aria-labelledby="education-hero-title" className="bg-white">
        <IndustryHero content={educationContent.hero} theme="green" />
      </header>

      {/* SOLUTIONS */}
      <section aria-labelledby="solutions-heading" className="py-16">
        <div className="container max-w-7xl mx-auto px-6">
          <h2 id="solutions-heading" className="sr-only">
            Education Solutions
          </h2>
          <IndustrySolutions content={educationContent.solutions} theme="green" />
        </div>
      </section>

      {/* BENEFITS */}
      <section aria-labelledby="benefits-heading" className="bg-gray-50 py-16">
        <div className="container max-w-7xl mx-auto px-6">
          <h2 id="benefits-heading" className="sr-only">
            Benefits of our Education Solutions
          </h2>
          <IndustryBenefits content={educationContent.benefits} theme="green" />
        </div>
      </section>

      {/* Optional visual / CTA block for conversions */}
      <section className="py-12">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-extrabold">Ready to modernize learning at your institution?</h3>
          <p className="mt-3 text-gray-700">
            Talk to our education technology experts for a pragmatic roadmap and a clear estimate.
          </p>
          <a
            href="/contact"
            className="inline-block mt-6 px-6 py-3 rounded-md bg-green-600 text-white font-semibold shadow"
            aria-label="Contact Radoms Digital about Education solutions"
          >
            Get a Free Consultation
          </a>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
};

export default EducationPage;
