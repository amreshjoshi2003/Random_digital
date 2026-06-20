
import Image from "next/image";
import ChooseUs from "@/components/aboutComp/ChooseUs";
import History from "@/components/aboutComp/History";
import ValuesList from "@/components/aboutComp/Values";
import WhatWeDo from "@/components/aboutComp/WhatWeDo";
import CallToAction from "@/components/CallToAction";
import CompanyStats from "@/components/CompanyStats";
import Client from "@/components/homeComp/Client";
import HeroSection from "@/components/coreTeam/HeroSection";
import TeamSection from "@/components/coreTeam/TeamSection";

export const dynamic = "force-static";


export const metadata = {
  title: "About Radoms Digital — Custom Software, Web & Mobile App Development",
  description:
    "Radoms Digital builds scalable web and mobile products, offers SaaS product engineering, dedicated teams, and end-to-end digital transformation for startups and enterprises.",
  keywords: [
    "custom software development company in India",
    "web application development services for startups",
    "mobile app development company React Native Next.js",
    "SaaS product engineering and MVP development",
    "dedicated engineering teams staff augmentation India",
    "digital transformation services for enterprises",
    "product engineering agency for B2B SaaS",
    "secure scalable web and mobile apps development",
    "next.js and node.js development services",
    "UI/UX design and product strategy for startups"
  ],
  applicationName: "Radoms Digital",
  authors: [{ name: "Radoms Digital", url: "https://www.radomsdigital.com" }],
  openGraph: {
    title: "About Radoms Digital — Custom Software & Digital Solutions",
    description:
      "Learn how Radoms Digital helps startups and enterprises build scalable web and mobile products, SaaS platforms, and digital transformation roadmaps.",
    url: "https://www.radomsdigital.com/about",
    siteName: "Radoms Digital",
    images: [
      {
        url: "https://www.radomsdigital.com/aboutbanner.webp",
        width: 1200,
        height: 630,
        alt: "Radoms Digital - About Us banner",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital - About Us",
    description:
      "Custom software, web & mobile app development tailored for business growth and scale.",
    images: ["https://www.radomsdigital.com/aboutbanner.webp"],
    creator: "@radomsdigital",
  },
  metadataBase: new URL("https://www.radomsdigital.com"),
  alternates: {
    canonical: "/about",
  },
};


const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Radoms Digital Pvt Ltd",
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
      contactOption: "TollFree",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
      email: "info@radomsdigital.com",
    },
    {
      "@type": "ContactPoint",
      telephone: "+91-120-5150892",
      contactType: "office",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

const webpageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "About — Radoms Digital",
  description:
    "About Radoms Digital: mission, values, team, and how we deliver custom software and digital transformation services.",
  url: "https://www.radomsdigital.com/about",
  inLanguage: "en-US",
  isPartOf: { "@type": "WebSite", url: "https://www.radomsdigital.com" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.radomsdigital.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "About",
      "item": "https://www.radomsdigital.com/about"
    }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How long does it take to build an MVP?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A typical SaaS MVP is delivered in 6–12 weeks depending on scope and integrations. We focus on core user journeys to ship usable products quickly."
      }
    },
    {
      "@type": "Question",
      "name": "Which tech stack do you recommend for startups?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We commonly use Next.js for frontend, Node.js/TypeScript for backend, and managed cloud infrastructure (AWS/GCP) to speed development and ensure scalability."
      }
    },
    {
      "@type": "Question",
      "name": "Do you provide dedicated engineering teams?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes—we offer vetted dedicated teams, staff augmentation, and flexible engagement models with transparent communication and delivery cadence."
      }
    }
  ]
};

/* ---------------------------
   Page component
   - semantic sections, aria labels
   - accessible contact info in <address>
   --------------------------- */
const About = () => {
  return (
    <main className="w-full antialiased text-slate-900">
      {/* HERO */}
      <header className="w-full bg-white">
        <div className="max-w-[1300px] mx-auto px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: headline & copy */}
            <div className="pt-2 lg:pt-6">
              <h1 className="text-[46px] sm:text-[56px] md:text-[72px] leading-tight font-extrabold text-slate-900">
                Welcome to
                <br />
                <span className="block">
                  <span className="text-[#dd960c] mr-3">Radoms</span>
                  <span className="text-[#0b8494]">Digital</span>
                </span>
              </h1>

              <p className="mt-6 text-lg lg:text-xl text-slate-700 max-w-[680px] leading-relaxed">
                We build scalable digital products and offer end-to-end software
                engineering: product discovery, UX, secure engineering, and
                post-launch support. Partner with us to ship reliable web and
                mobile applications that accelerate growth.
              </p>

              <ul className="mt-6 list-disc ml-5 text-slate-700 space-y-2 text-base">
                <li>Custom web & mobile app development (React, Next.js, Node.js)</li>
                <li>SaaS product engineering & MVPs</li>
                <li>Dedicated engineering teams & staff augmentation</li>
              </ul>

              <address className="mt-6 not-italic text-sm lg:text-base text-slate-800">
                <p>
                  <strong>WhatsApp:</strong>{" "}
                  <a
                    href="https://wa.me/919415770571"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                    aria-label="WhatsApp Radoms Digital"
                  >
                    +91 94157 70571
                  </a>
                </p>
                <p className="mt-1">
                  <strong>Office:</strong>{" "}
                  <a href="tel:+911205150892" className="underline" aria-label="Call Radoms Digital">
                    +91 120 5150892
                  </a>
                </p>
                <p className="mt-1 text-xs text-gray-600">Available languages: English, Hindi</p>
              </address>
            </div>

            {/* Right: hero image */}
            <div className="flex justify-end items-start pt-2 lg:pt-0" aria-hidden>
              <div className="w-[380px] sm:w-[420px] md:w-[520px] lg:w-[560px] -mt-2 lg:mt-0">
                <div className="rounded-xl shadow-2xl overflow-hidden bg-white border border-slate-100">
                  <Image
                    src="/aboutimg/about_hero.webp"
                    alt="Illustration showing Radoms Digital services and team collaboration"
                    width={1120}
                    height={1120}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <section className="bg-[#F5F5F5] text-black py-14" aria-labelledby="history-heading">
        <h2 id="history-heading" className="text-black text-center font-black md:text-[40px] sm:text-[30px] text-[25px] mb-5">
          Our History
        </h2>
        <div className="max-w-7xl mx-auto px-6">
          <History />
        </div>
      </section>

      <section className="bg-white py-14" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-6">
          <h2 id="values-heading" className="text-center font-black md:text-[40px] sm:text-[30px] text-[25px] mb-3">
            Our Values
          </h2>
          <p className="text-center text-gray-700 max-w-3xl mx-auto px-4">
            Transparency, engineering excellence, and user-first product thinking guide every project.
          </p>
          <div className="mt-6">
            <ValuesList />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] py-10" aria-labelledby="what-we-do-heading">
        <div className="max-w-7xl mx-auto px-6">
          <h2 id="what-we-do-heading" className="text-center font-black md:text-[50px] sm:text-[30px] text-[25px] mb-10">
            What We Do
          </h2>
          <div className="flex justify-center">
            <WhatWeDo />
          </div>

          <div className="mt-8">
            <HeroSection />
            <TeamSection />
          </div>
        </div>
      </section>

      <CompanyStats />

      <section className="bg-[#F5F5F5] py-14">
        <div className="max-w-7xl mx-auto px-6">
          <ChooseUs />
        </div>
      </section>

      <section className="bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <Client />
        </div>
      </section>

      <section className="bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-6">
          <CallToAction
            title="Contact Us"
            description="Ready to accelerate your product? Talk to our product engineers and get a practical estimate."
            buttonText="Contact Us"
            buttonUrl="/contact"
            bgImageUrl="/cta.png"
          />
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
};

export default About;
