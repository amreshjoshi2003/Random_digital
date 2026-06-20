export const dynamic = 'force-static';
import ContactForm from "@/components/contactComp/contact-form";
import ContactHero from "@/components/contactComp/ContactHero";
import { Suspense } from "react";

export const metadata = {
  metadataBase: new URL("https://www.radomsdigital.com"), // ✅ RECOMMENDED: use your real deployed domain
  title: "Contact Us | Radoms Digital - Let's Build Something Great Together",
  description:
    "Have a project in mind? Get in touch with Radoms Digital to discuss your software needs. We’re here to help you turn your ideas into reality.",
  keywords:
    "Radoms Digital, contact us, software development, IT services, custom apps, web solutions, digital agency",
  openGraph: {
    title: "Contact Us | Radoms Digital - Let's Build Something Great Together",
    description:
      "Have a project in mind? Get in touch with Radoms Digital to discuss your software needs. We're here to help you turn your ideas into reality.",
    images: [
      {
        url: "/contact/contact.png",
        width: 1200,
        height: 630,
        alt: "Contact Us Radoms Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Radoms Digital - Let's Build Something Great Together",
    description:
      "Have a project in mind? Get in touch with Radoms Digital to discuss your software needs. We’re here to help you turn your ideas into reality.",
    images: ["/contact/contact.png"],
  },
};

const Contact = () => {
  return (
    <div className="bg-white text-white">
      {/* Hero Section */}
      {/* <ContactHero /> */}

      {/* Contact Form Section */}
      <Suspense fallback={<div>Loading contact form...</div>}>
        <ContactForm />
      </Suspense>

      {/* Google Map Section */}
      <div className="mt-[-40px] md:mt-[-20px] relative z-10">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.809296273498!2d77.42782235952455!3d28.605497338925638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceffc3db23b05%3A0xa6ab867d35130008!2sRadoms%20Digital!5e0!3m2!1sen!2sin!4v1736319064260!5m2!1sen!2sin"
          width="100%"
          height="350"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              "name": "Contact Us - Radoms Digital Pvt Ltd",
              "url": "https://www.radomsdigital.com/contact"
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

export default Contact;
