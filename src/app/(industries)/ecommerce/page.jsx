import IndustryBenefits from "@/components/industries/benefits-section";
import IndustryHero from "@/components/industries/hero-section";
import IndustrySolutions from "@/components/industries/solution-section";
import { ecommerceContent } from "@/data/industries/ecommerce";

export const metadata = {
  title: "Radoms Digital | eCommerce Design, Development & Optimization Services",
  description:
    "Radoms Digital provides expert eCommerce website design, development, and optimization services. We create scalable, conversion-focused online stores that enhance user experience, boost sales, and grow your brand.",
  keywords: [
    "ecommerce website design services",
    "ecommerce website development services",
    "custom ecommerce development",
    "responsive ecommerce design",
    "mobile-friendly ecommerce design",
    "enterprise ecommerce development",
    "UX UI design for ecommerce websites",
    "Shopify development services",
    "WooCommerce development services",
    "Magento development services",
    "headless ecommerce solutions",
    "Next.js ecommerce development",
    "React ecommerce development",
    "ecommerce performance optimization",
    "speed optimization for online stores",
    "ecommerce conversion rate optimization",
    "secure payment gateway integration",
    "multi-vendor marketplace development",
    "mobile commerce app development",
    "inventory and order management systems",
    "seo for ecommerce websites",
    "digital marketing for ecommerce",
    "payment gateway integration India",
    "headless commerce with Next.js",
    "progressive web app ecommerce",
    "checkout optimization for ecommerce",
    "ecommerce analytics and dashboards",
    "B2B ecommerce solutions",
    "subscription ecommerce development",
    "omnichannel ecommerce solutions"
 
  ],
  openGraph: {
    title:
      "Radoms Digital | Professional eCommerce Design & Development Services",
    description:
      "We help businesses build scalable, high-performing eCommerce platforms. From design to optimization, Radoms Digital delivers complete digital store solutions that drive sales.",
    url: "https://www.radomsdigital.com/ecommerce",
    type: "website",
    siteName: "Radoms Digital",
    locale: "en_US",
    images: [
      {
        url: "https://www.radomsdigital.com/images/logo-big.png",
        width: 1200,
        height: 630,
        alt: "Radoms Digital eCommerce Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Radoms Digital | eCommerce Website Design & Optimization Services",
    description:
      "Transform your online store with Radoms Digital — professional eCommerce website design, development, and optimization services built for results.",
    creator: "@RadomsDigital",
    images: ["https://www.radomsdigital.com/images/logo-big.png"],
  },
  alternates: {
    canonical: "https://www.radomsdigital.com/ecommerce",
  },
};

const EcommercePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <IndustryHero content={ecommerceContent.hero} theme="purple" />
      <IndustrySolutions content={ecommerceContent.solutions} theme="purple" />
      <IndustryBenefits content={ecommerceContent.benefits} theme="purple" />

      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": "https://www.radomsdigital.com/ecommerce",
                url: "https://www.radomsdigital.com/ecommerce",
                name: "eCommerce Solutions | Radoms Digital",
                description:
                  "Build high-converting eCommerce experiences with Radoms Digital. We design and develop tailored eCommerce platforms that drive engagement, increase conversions, and scale with your business.",
                inLanguage: "en",
                isPartOf: {
                  "@type": "WebSite",
                  url: "https://www.radomsdigital.com",
                  name: "Radoms Digital",
                },
              },
              {
                "@type": "Organization",
                name: "Radoms Digital",
                url: "https://www.radomsdigital.com",
                logo: "https://www.radomsdigital.com/images/logo-big.png",
                sameAs: [
                  "https://www.linkedin.com/company/radomsdigital",
                  "https://www.instagram.com/radomsdigital",
                  "https://www.facebook.com/radomsdigital",
                ],
              },
              {
                "@type": "Service",
                serviceType: "eCommerce Solutions & Development Services",
                provider: {
                  "@type": "Organization",
                  name: "Radoms Digital",
                  url: "https://www.radomsdigital.com",
                },
                description:
                  "Radoms Digital provides eCommerce design, development, and optimization services that boost conversions, customer satisfaction, and sales. Our solutions include multi-vendor marketplaces, secure checkout, mobile commerce, and analytics dashboards.",
                areaServed: {
                  "@type": "Place",
                  name: "Worldwide",
                },
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: "eCommerce Services Catalog",
                  itemListElement: [
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Multi-Vendor Marketplaces",
                        description:
                          "Allow multiple vendors to manage products and orders through intuitive dashboards.",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Mobile Commerce",
                        description:
                          "Build mobile-responsive and app-based eCommerce experiences for Android and iOS.",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Sales & Analytics Dashboards",
                        description:
                          "Track revenue, user behavior, and inventory through real-time analytics tools.",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Inventory & Order Management",
                        description:
                          "Automate inventory sync, stock alerts, and order tracking with seamless integrations.",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Secure Checkout Systems",
                        description:
                          "Support UPI, cards, wallets, and BNPL with enterprise-grade encryption.",
                      },
                    },
                    {
                      "@type": "Offer",
                      itemOffered: {
                        "@type": "Service",
                        name: "Performance & SEO Optimization",
                        description:
                          "Boost site speed, Core Web Vitals, and search visibility for higher conversion rates.",
                      },
                    },
                  ],
                },
                offers: {
                  "@type": "Offer",
                  url: "https://www.radomsdigital.com/ecommerce",
                  priceCurrency: "INR",
                  price: "Custom Quote",
                  availability: "https://schema.org/InStock",
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.9",
                  reviewCount: "120",
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.radomsdigital.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "eCommerce Solutions",
                    item: "https://www.radomsdigital.com/ecommerce",
                  },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
};

export default EcommercePage;
