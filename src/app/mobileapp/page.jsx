import React from 'react';
import HeroSelection from '@/components/mobileApp/HeroSelection';  
import MobileAppCapabilities from '@/components/mobileApp/MobileAppCapabilities';
import ProvenOrganicSEO from '@/components/mobileApp/ProvenOrganicSEO';
import CompanyStats from '@/components/CompanyStats';
import Testimonial from '@/components/homeComp/Testimonial';
import PricingSection from '@/components/mobileApp/PricingSection';
import ServiceOffer from '@/components/mobileApp/Service-offer';

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"),
  title: "Mobile App Development Services | Radoms Digital",
  description:
    "From concept to launch, Radoms Digital offers comprehensive mobile app development services. We build high-quality, scalable apps for startups, SMBs, and enterprises. Partner with us for iOS, Android, and cross-platform solutions.",
  keywords:
    "Radoms Digital, mobile app development, iOS app, Android app, cross-platform, app development company, custom apps, mobile solutions, technology partner, India, global",
  openGraph: {
    title: "Mobile App Development Services | Radoms Digital",
    description:
      "From concept to launch, Radoms Digital offers comprehensive mobile app development services. We build high-quality, scalable apps for startups, SMBs, and enterprises. Partner with us for iOS, Android, and cross-platform solutions.",
    url: "https://www.radomsdigital.com/mobileapp",
    images: [
      {
        url: "/appimg.png",
        width: 1200,
        height: 630,
        alt: "Mobile App Development Banner",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development Services | Radoms Digital",
    description:
      "From concept to launch, Radoms Digital offers comprehensive mobile app development services. We build high-quality, scalable apps for startups, SMBs, and enterprises. Partner with us for iOS, Android, and cross-platform solutions.",
    images: ["/appimg.png"],
    site: "@radomsdigital",
    creator: "@radomsdigital",
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/mobileapp",
  },
};

export default function Page() {
  return (
    <div>
      <HeroSelection />
      <PricingSection />
      <MobileAppCapabilities />
      <CompanyStats />
      <ProvenOrganicSEO />
      <ServiceOffer />
      <Testimonial />
    </div>
  );
}
