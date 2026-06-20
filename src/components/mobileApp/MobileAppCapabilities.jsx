"use client";

import { useRouter } from "next/navigation";
import Head from "next/head";
import {
  FaMobileAlt,
  FaCube,
  FaClock,
  FaAndroid,
  FaApple,
  FaReact,
  FaLaptop,
  FaVrCardboard,
  FaRobot,
} from "react-icons/fa";

export default function MobileAppCapabilities() {
  const router = useRouter();

  const handleCallRedirect = () => {
    router.push("/contact");
  };

  const services = [
    {
      icon: <FaMobileAlt size={30} color="#4F46E5" />,
      title: "Mobile App Consulting",
      description:
        "10+ years of experience in mobile app consulting to guide your business to success.",
      path: "/mobile-application-development",
    },
    {
      icon: <FaCube size={30} color="#10B981" />,
      title: "Blockchain Mobile Apps",
      description:
        "Secure blockchain-based mobile apps tailored for your business with advanced security.",
      path: "/blockchain",
    },
    {
      icon: <FaClock size={30} color="#F59E0B" />,
      title: "Wearable App Development",
      description:
        "Innovative apps for wearable devices to enhance user experiences and business efficiency.",
      path: "/software-development",
    },
    {
      icon: <FaAndroid size={30} color="#3DDC84" />,
      title: "Android App Development",
      description:
        "Robust Android app development using native and hybrid frameworks for scalable solutions.",
      path: "/android-application-development",
    },
    {
      icon: <FaApple size={30} color="#111827" />,
      title: "iOS Development",
      description:
        "Elegant and secure iOS app development following Apple's best practices and guidelines.",
      path: "/ios-application-development",
    },
    {
      icon: <FaReact size={30} color="#61DBFB" />,
      title: "React Native App Development",
      description:
        "Cross-platform app development with React Native for faster deployment and cost savings.",
      path: "/react-native-app-development",
    },
    {
      icon: <FaLaptop size={30} color="#6366F1" />,
      title: "Hybrid Mobile App Development",
      description:
        "Fast, flexible, and cost-effective hybrid app development for modern businesses.",
      path: "/hybrid-mobile-app-development",
    },
    {
      icon: <FaVrCardboard size={30} color="#EC4899" />,
      title: "AR/VR Mobile App",
      description:
        "Interactive AR/VR apps for business, entertainment, and education sectors with immersive experiences.",
      path: "/ar-vr-mobile-app",
    },
    {
      icon: <FaRobot size={30} color="#F43F5E" />,
      title: "AI/Machine Learning Apps",
      description:
        "AI-powered mobile apps that deliver automation, insights, and business growth opportunities.",
      path: "/aagenting-ai",
    },
  ];

  return (
    <>
      <Head>
        <title>Mobile App Development Capabilities | Radoms Digital</title>
        <meta
          name="description"
          content="Explore Radoms Digital's advanced mobile app development capabilities including AI apps, AR/VR, blockchain, wearable, Android, iOS, and hybrid app solutions."
        />
        <meta
          name="keywords"
          content="Mobile App Development, Hybrid App, AI Apps, AR VR Apps, Blockchain Mobile App, Android iOS Development, Radoms Digital"
        />
        <meta name="author" content="Radoms Digital" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Tags */}
        <meta property="og:title" content="Mobile App Development Services | Radoms Digital" />
        <meta
          property="og:description"
          content="We provide cutting-edge mobile app development services including AI, AR/VR, blockchain, and cross-platform solutions."
        />
        <meta property="og:image" content="/seo-thumbnail.jpg" />
        <meta property="og:url" content="https://radomsdigital.com/mobile-app-capabilities" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Mobile App Development Services | Radoms Digital" />
        <meta
          name="twitter:description"
          content="We provide cutting-edge mobile app development services including AI, AR/VR, blockchain, and cross-platform solutions."
        />
        <meta name="twitter:image" content="/seo-thumbnail.jpg" />

        {/* Canonical Link */}
        <link rel="canonical" href="https://radomsdigital.com/mobile-app-capabilities" />

        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              serviceType: "Mobile App Development Services",
              provider: {
                "@type": "Organization",
                name: "Radoms Digital",
                url: "https://radomsdigital.com",
                logo: "https://radomsdigital.com/logo.png",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+91-9415770571",
                  contactType: "Customer Service",
                  email: "info@radomsdigital.com",
                },
              },
              areaServed: "Global",
              description:
                "Radoms Digital offers advanced mobile app development capabilities including AI, AR/VR, blockchain, wearable, Android, iOS, and hybrid app solutions.",
            }),
          }}
        />
      </Head>

      <section className="bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 py-16 px-4 sm:px-8 lg:px-20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
            <span className="border-l-4 border-emerald-500 pl-3">
              Our Mobile App Development Capabilities
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6 flex flex-col items-center text-center h-full cursor-pointer hover:scale-105"
                onClick={() => router.push(service.path)}
                tabIndex={0}
                role="button"
                onKeyPress={(e) => {
                  if (e.key === "Enter" || e.key === " ") router.push(service.path);
                }}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg text-gray-800 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <button
            onClick={handleCallRedirect}
            className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 text-white font-semibold py-3 px-6 rounded-full hover:from-yellow-500 hover:via-orange-500 hover:to-red-500 transition flex items-center mx-auto"
          >
            📞 Book a Free 30-Minute Call
          </button>
        </div>
      </section>
    </>
  );
}
