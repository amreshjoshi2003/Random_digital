"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import CookieConsent from "react-cookie-consent";
import {
  FaFacebookSquare,
  FaInstagramSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const Header = () => {
  useEffect(() => {
    console.log("✅ CookieConsent mounted");
  }, []);

  return (
    <div className="relative">
      {/* ✅ Google Tag Manager Script */}
      {/* <Script id="gtm-script" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','AW-17462899055');
        `}
      </Script> */}

      {/* ✅ Google Analytics Script */}
      {/* <Script
        src="https://www.googletagmanager.com/gtag/js?id=AW-17462899055"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-17462899055');
        `}
      </Script> */}

      {/* ✅ Cookie Consent Banner */}
      <CookieConsent
        location="bottom"
        cookieName="radoms_cookie_consent"
        containerClasses="!bg-[#0d1117] text-white text-[15px] px-5 py-3 flex justify-between items-center z-[9999]"
        buttonText="Accept"
        enableDeclineButton
        declineButtonText="Reject"
        buttonClasses="!bg-green-600 text-white font-bold py-2 px-4 rounded-md mr-2 hover:opacity-90 transition-all"
        declineButtonClasses="!bg-red-600 text-white font-bold py-2 px-4 rounded-md hover:opacity-90 transition-all"
        expires={150}
      >
        We use Google Analytics cookies to understand how visitors use our site and improve your experience.{" "}
        <Link href="/privacy" className="underline ml-1 text-white">
          Privacy Policy
        </Link>
      </CookieConsent>
    </div>
  );
};

export default Header;
