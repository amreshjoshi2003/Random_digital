export const dynamic = 'force-static';
import { privacySections } from "@/data/aboutUs";
import Image from "next/image";

export const metadata = {
  title: "Privacy Policy | Radoms Digital",
  description:
    "Our privacy policy details the measures we take to protect your data and ensure transparency in how it is used.",
  keywords:
    "Radoms Digital, about us, software development, IT services, custom apps, web solutions, digital agency",
  openGraph: {
    title: "Privacy Policy | Radoms Digital",
    description:
      "Our privacy policy details the measures we take to protect your data and ensure transparency in how it is used.",
    images: [
      {
        url: "/aboutbanner.webp",
        width: 1200,
        height: 630,
        alt: "Privacy Policy Radoms Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Radoms Digital",
    description:
      "Our privacy policy details the measures we take to protect your data and ensure transparency in how it is used.",
    images: ["/aboutbanner.webp"],
  },
};

const Privacy = () => {
  return (
    <div className="min-h-screen bg-black">
      <div
        style={{
          backgroundImage: `linear-gradient(to top, rgba(0, 0, 0, 1) 2%, rgba(0, 0, 0, 0) 40%), url("/aboutbanner.webp")`,
        }}
        className="h-auto sm:h-[60vh] bg-center bg-cover flex items-center justify-center flex-col sm:flex-col text-white text-center md:flex-row px-6 sm:px-10 md:px-14 lg:px-16"
      >
        <div className="flex-1  mt-5 sm:mt-0">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 text-center sm:text-left">
            Your <span className="text-gradient">Privacy </span>Matters
          </h1>
          <p className="text-lg sm:text-xl text-justify sm:text-left">
            We value your trust and are committed to safeguarding your personal
            information. Our privacy policy details the measures we take to
            protect your data and ensure transparency in how it is used.
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex-1 flex justify-center items-center">
          <Image
            src="/privacy.png"
            alt="about Img"
            width={400}
            height={400}
            loading="lazy"
            className="object-contain"
          />
        </div>
      </div>
      <div className="max-w-4xl mx-auto py-8 text-white">
        <h2 className="text-center font-black md:text-[40px] sm:text-[30px] xs:text-[25px] text-[25px] mb-5">
          Privacy Policy
        </h2>

        <div className="space-y-10">
          {privacySections.map((section, index) => (
            <section key={index} className="flex flex-col sm:flex-row">
              <h2 className="sm:w-1/3 w-3/3 text-xl text-blue-600  font-semibold">
                {section.title}
              </h2>
              <p className="sm:w-2/3 w-3/3 text-gray-400">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Privacy Policy - Radoms Digital Pvt Ltd",
              "url": "https://www.radomsdigital.com/privacy"
            },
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
              "contactPoint": [{
                "@type": "ContactPoint",
                "telephone": "+91-XXXXXXXXXX",
                "contactType": "customer support",
                "email": "info@radomsdigital.com"
              }]
            }
          ])
        }}
      />
    </div>
  );
};

export default Privacy;
