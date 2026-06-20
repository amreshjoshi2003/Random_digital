import ClarityScript from "@/components/ClarityScript";
import CompanyStats from "@/components/CompanyStats";
import Ai from "@/app/Ai/ai";
import About from "@/components/homeComp/About";
import Hero from "@/components/homeComp/Hero";
// import Services from "@/components/homeComp/Services";
import Testimonial from "@/components/homeComp/Testimonial";
import ContactForm from "@/components/contactComp/contact-form";
import HeroSelection from "@/components/mobileApp/HeroSelection";
import RadomsServicesSection from "@/components/mobileApp/RadomsServicesSection";
import RoboticsHero from "@/components/robotics-training/RoboticsHero";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Radoms Digital | Top Software Development & IT Solutions Company",
  description:
    "Radoms Digital is a leading software development and IT solutions company that delivers high-performance mobile apps, web platforms, and digital experiences.",
};

export default function Home() {
  return (
    <div className=" w-full relative">
      {/* 👉 Microsoft Clarity Integration */}
      <ClarityScript />
      <Hero />
      <RoboticsHero/>
      <RadomsServicesSection/>
      <Ai />
       
       {/* <HeroSelection /> */}
      {/* <Services /> */}
      <CompanyStats />
      {/* <Testimonial /> */}

      <Suspense fallback={<div>Loading contact form...</div>}>
        <ContactForm />
      </Suspense>

      {/* 👉 Structured Data (Schema.org) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Radoms Digital Pvt Ltd",
              "url": "https://www.radomsdigital.com",
              "logo": "https://www.radomsdigital.com/images/logo-big.png",
              "sameAs": [
                "https://www.linkedin.com/company/radoms-digital/",
                "https://twitter.com/radomsdigital"
              ],
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "telephone": "+91 94157 70571",
                  "contactType": "customer support",
                  "email": "info@radomsdigital.com"
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "url": "https://www.radomsdigital.com",
              "name": "Radoms Digital Pvt Ltd",
              "potentialAction": {
                "@type": "SearchAction",
                "target":
                  "https://www.radomsdigital.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }
          ])
        }}
      />
    </div>
  );
}
