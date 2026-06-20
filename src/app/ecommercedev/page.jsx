import React from "react";
import Hero from "@/components/eCommerceDev/Hero";
import ServicesSection from "@/components/eCommerceDev/ServicesSection";
import Testimonials from "@/components/eCommerceDev/Testimonials";
import Contact from "@/components/contactComp/contact-form"


export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <main>
      <Hero />
      <ServicesSection />
      <Testimonials />
      <Contact />
    </main>
  );
}
 