"use client";

import React from "react";
import ShopifyHero from "../../components/shopity/ShopifyHero";
import AboutSection from "../../components/shopity/AboutSection";
import PricingSection from "../../components/shopity/PricingSection";
import NewsletterSection from  "../../components/shopity/NewsletterSection"



export default function ShopifyPage() {
  return (
    <>
      <ShopifyHero />
      <AboutSection/>
      <PricingSection/>
      <NewsletterSection/>
     
    </>
  );
}
