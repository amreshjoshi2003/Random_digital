"use client";

import { useEffect } from "react";
import Script from "next/script";


export default function ClarityScript() {
  // Fallback injection (safe for SSR/client mismatch)
  useEffect(() => {
    if (typeof window !== "undefined" && !window.clarity) {
      (function (c, l, a, r, i, t, y) {
        c[a] =
          c[a] ||
          function () {
            (c[a].q = c[a].q || []).push(arguments);
          };
        t = l.createElement(r);
        t.async = true;
        t.src = "https://www.clarity.ms/tag/" + i;
        y = l.getElementsByTagName(r)[0];
        y.parentNode.insertBefore(t, y);
      })(window, document, "clarity", "script", "so4bi7fnuz"); 
    }
  }, []);

  return (
    <Script
      id="clarity-loader"
      strategy="afterInteractive" 
      dangerouslySetInnerHTML={{
        __html: `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "so4bi7fnuz");
        `,
      }}
    />
  );
}
