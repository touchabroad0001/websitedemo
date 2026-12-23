import type { Metadata } from "next";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { SITE_DATA } from "@/data/siteData";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { GlassCursor } from "@/components/GlassCursor";
import { InteractiveBackground } from "@/components/InteractiveBackground";
import { InteraktChatWidget } from "@/components/InteraktChatWidget";
import { assetPath } from "@/lib/paths";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_DATA.siteConfig.seoDefaults.title,
    template: `%s | ${SITE_DATA.siteConfig.brandName}`,
  },
  description: SITE_DATA.siteConfig.seoDefaults.description,
  openGraph: {
    type: "website",
    siteName: `${SITE_DATA.siteConfig.brandName} Educational Services`,
    title: SITE_DATA.siteConfig.seoDefaults.title,
    description: SITE_DATA.siteConfig.seoDefaults.description,
    images: [assetPath("/images/touch-abroad-logo.png")],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DATA.siteConfig.seoDefaults.title,
    description: SITE_DATA.siteConfig.seoDefaults.description,
    images: [assetPath("/images/touch-abroad-logo.png")],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { siteConfig, googleProfile, courses } = SITE_DATA;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: googleProfile.businessName,
    slogan: siteConfig.tagline,
    description: siteConfig.seoDefaults.description,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "7560 Airport Rd, Unit 12",
      addressLocality: "Mississauga",
      addressRegion: "ON",
      postalCode: "L4T 4H4",
      addressCountry: "CA",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(googleProfile.rating),
      reviewCount: String(googleProfile.totalReviews),
    },
  };

  return (
    <html lang="en">
      <body className="ambient-mesh min-h-screen bg-ice text-midnight antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <InteractiveBackground />
        <Navbar courses={courses} />
        <main id="main-content" className="relative z-10 min-h-[70vh] pt-24 sm:pt-28">
          {children}
        </main>
        <div className="relative z-10">
          <Footer
            siteConfig={siteConfig}
            googleProfile={googleProfile}
            courses={courses}
          />
        </div>
        <FloatingActions
          phone={siteConfig.phone}
          whatsappNumber={siteConfig.whatsappNumber}
        />
        <ConsentAnalytics />
        <InteraktChatWidget />
        <GlassCursor />
      </body>
    </html>
  );
}
