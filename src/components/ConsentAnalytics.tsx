"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import { CONSENT_STORAGE_KEY } from "@/lib/tracking";

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

export function ConsentAnalytics() {
  const [consent, setConsent] = useState<"unknown" | "granted" | "denied">("unknown");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "granted" || saved === "denied") {
        setConsent(saved);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  function updateConsent(value: "granted" | "denied") {
    setConsent(value);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Ignore storage error
    }
  }

  return (
    <>
      {consent === "granted" && GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ta-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA4_ID}');
              ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ""}`}
          </Script>
        </>
      )}

      {consent === "granted" && GTM_ID && (
        <Script id="ta-gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {consent === "granted" && META_PIXEL_ID && (
        <Script id="ta-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');`}
        </Script>
      )}

      {consent === "granted" && CLARITY_ID && (
        <Script id="ta-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      )}

      {consent === "unknown" && (
        <aside
          aria-label="Privacy and cookie preferences"
          className="fixed bottom-20 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl glass-surface p-4 sm:bottom-5 sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-navy">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="flex-1 text-xs leading-relaxed text-midnight/85">
              <p className="font-semibold text-navy">Privacy &amp; Analytics Consent</p>
              <p className="mt-1">
                We use essential session cookies for portal security and, with your consent,
                analytics to improve program guidance. See our{" "}
                <Link href="/privacy-policy" className="font-medium text-navy underline">
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => updateConsent("granted")}
                  className="rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-light"
                >
                  Accept Analytics
                </button>
                <button
                  type="button"
                  onClick={() => updateConsent("denied")}
                  className="rounded-full border border-silver bg-white px-4 py-1.5 text-xs font-semibold text-midnight transition hover:bg-ice"
                >
                  Essential Only
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateConsent("denied")}
              aria-label="Dismiss privacy banner"
              className="rounded-lg p-1 text-slate-muted hover:bg-soft-blue hover:text-navy"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
