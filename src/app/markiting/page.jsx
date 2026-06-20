import React from "react";
import Hero from "../../components/markiting/Hero";
import Services from "../../components/markiting/Services";
import AboutSection from "../../components/markiting/AboutSection";
import PricingSection from "../../components/markiting/PricingSection";


export const metadata = {
  title:
    "Radoms Digital | Global Data-Driven Marketing, Analytics & Technology Company",
  description:
    "Radoms Digital is a global data-driven marketing and technology company empowering brands with AI, analytics, and innovation for measurable business growth.",
  keywords:
    "global digital solutions company, digital marketing agency, AI marketing company, web development, app development, SEO agency, PPC advertising, social media marketing, content strategy, data analytics, AI-powered marketing, marketing automation, performance marketing, digital transformation, global branding, B2B marketing, enterprise technology, growth marketing agency, customer engagement, predictive analytics, website optimization, eCommerce marketing, lead generation, UX strategy, UI design, Radoms Digital, Amresh Joshi, AI-driven campaigns, global business strategy, data intelligence company, integrated marketing, omnichannel marketing, creative marketing company, startup marketing solutions, innovation-driven growth, India digital agency, best marketing company in India, business automation company, software development, global web design, IT consulting",
  authors: [{ name: "Radoms Digital", url: "https://radomsdigital.com" }],
  creator: "Amresh Joshi",
  publisher: "Radoms Digital",
  metadataBase: new URL("https://radomsdigital.com"),
  alternates: { canonical: "https://radomsdigital.com/" },
  themeColor: "#0A0A0A",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title:
      "Radoms Digital | Global Data-Driven Digital Solutions Company",
    description:
      "Empowering global brands through data, AI, and digital transformation. Partner with Radoms Digital to scale your business growth worldwide.",
    url: "https://radomsdigital.com/",
    siteName: "Radoms Digital",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://radomsdigital.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Radoms Digital - Data-Driven Digital Solutions Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Radoms Digital | Data-Driven Marketing & Technology Company",
    description:
      "AI-powered marketing, analytics, and technology innovation for global business success.",
    images: ["https://radomsdigital.com/og-image.jpg"],
    creator: "@radomsdigital",
  },
};

export default function Page() {
  return (
    <>
    
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Radoms Digital",
            url: "https://radomsdigital.com",
            logo: "https://radomsdigital.com/logo.png",
            sameAs: [
              "https://www.linkedin.com/company/radomsdigital",
              "https://twitter.com/radomsdigital",
              "https://www.instagram.com/radomsdigital",
            ],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91-94157-70571",
              contactType: "Customer Support",
              areaServed: "Worldwide",
              availableLanguage: ["English", "Hindi"],
            },
            founder: {
              "@type": "Person",
              name: "Amresh Joshi",
              jobTitle: "Marketing & Data Strategy Manager",
            },
          }),
        }}
      />

      {/* ✅ JSON-LD: WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Radoms Digital",
            url: "https://radomsdigital.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://radomsdigital.com/?s={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />

      {/* ✅ JSON-LD: FAQ (optional but great for rich results) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "What services does Radoms Digital offer?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Radoms Digital offers data-driven digital marketing, AI-powered analytics, web and app development, SEO, PPC, branding, and business automation solutions globally.",
                },
              },
              {
                "@type": "Question",
                name: "How can I contact Radoms Digital?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "You can reach us at +91-94157-70571 or email info@radomsdigital.com. We serve clients across India, USA, UK, and the Middle East.",
                },
              },
              {
                "@type": "Question",
                name: "What makes Radoms Digital different?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "We combine creativity, data, and AI-driven strategies to deliver performance-based solutions that drive measurable business outcomes.",
                },
              },
            ],
          }),
        }}
      />

    
      <main className="overflow-hidden bg-white text-gray-900">
       
        <h1 className="sr-only">
          Radoms Digital Global Data-Driven Marketing, Analytics & Technology Company
        </h1>

        <Hero />
        <PricingSection />
        <Services />
        <AboutSection />
      </main>
    </>
  );
}
