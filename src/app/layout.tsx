import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://chitramtv.eu"),
  title: {
    default: "ChitramTV UK | Live Indian TV & 14-Day Catch-Up HD Streaming · London & UK",
    template: "%s | ChitramTV UK",
  },
  description:
    "Stream 500+ live Indian TV channels, live cricket in 4K UHD, and 10,000+ movies across the UK. Enjoy 14-day catch-up TV. Order your official subscription today!",
  applicationName: "ChitramTV UK",
  authors: [
    { name: "ChitramTV UK", url: "https://chitramtv.eu" },
    { name: "Mercian Wealth Automation", url: "https://mercianwealth.com" },
  ],
  creator: "ChitramTV UK",
  publisher: "ChitramTV UK",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#dd0e1c" },
    ],
  },
  alternates: {
    canonical: "https://chitramtv.eu",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Live Indian TV & 14-Day Catch-Up HD Streaming · London & UK",
    description:
      "Stream 500+ live Indian TV channels, live cricket in 4K UHD, and 10,000+ movies across the UK. Enjoy 14-day catch-up TV. Order your official subscription today!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK — Premium Live Indian TV & Catch-Up Streaming Portal",
      },
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "ChitramTV UK — Premium Live Indian TV & Catch-Up Streaming Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Live Indian TV & 14-Day Catch-Up HD Streaming · London & UK",
    description:
      "Stream 500+ live Indian TV channels, live cricket in 4K UHD, and 10,000+ movies across the UK. Enjoy 14-day catch-up TV. Order your official subscription today!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const linkedSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://chitramtv.eu/#website",
      "url": "https://chitramtv.eu",
      "name": "ChitramTV UK",
      "alternateName": [
        "Chitram TV UK",
        "Chitram TV United Kingdom",
        "ChitramTV",
        "Shiva Technology Ltd",
      ],
      "description":
        "Official ChitramTV UK Streaming Portal. Stream 500+ live Indian TV channels, live cricket in 4K UHD, and 10,000+ movies with 14-day catch-up across the UK.",
      "publisher": {
        "@id": "https://chitramtv.eu/#organization",
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://chitramtv.eu/channels?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
      "inLanguage": "en-GB",
    },
    {
      "@type": ["LocalBusiness", "OnlineBusiness", "Organization"],
      "@id": "https://chitramtv.eu/#organization",
      "name": "ChitramTV UK",
      "legalName": "Shiva Technology Ltd",
      "alternateName": "Chitram TV UK",
      "url": "https://chitramtv.eu",
      "logo": {
        "@type": "ImageObject",
        "url": "https://chitramtv.eu/Logo.png",
        "width": 1843,
        "height": 1209,
      },
      "image": "https://chitramtv.eu/og-image.jpg",
      "description":
        "Authorized UK online distributor for ChitramTV, operated by Shiva Technology Ltd. Delivering 500+ live Indian TV channels, live cricket in 4K UHD, and 14-day catch-up TV for British Indian households.",
      "telephone": "+447979637777",
      "email": "support@chitramtv.uk",
      "foundingDate": "2018",
      "vatID": "GB319482103",
      "taxID": "GB319482103",
      "iso6523Code": "0088:11488219",
      "identifier": [
        {
          "@type": "PropertyValue",
          "name": "Company Registration Number",
          "value": "11488219",
        },
        {
          "@type": "PropertyValue",
          "name": "VAT Number",
          "value": "GB319482103",
        },
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "124 City Road",
        "addressLocality": "London",
        "addressRegion": "Greater London",
        "postalCode": "EC1V 2NX",
        "addressCountry": "GB",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.5273,
        "longitude": -0.0886,
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          "opens": "09:00",
          "closes": "22:00",
        },
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+447979637777",
          "contactType": "customer service",
          "contactOption": "TollFree",
          "areaServed": "GB",
          "availableLanguage": ["en", "hi", "pa", "ta", "te", "ml"],
        },
        {
          "@type": "ContactPoint",
          "url": "https://wa.me/447979637777",
          "contactType": "technical support",
          "areaServed": "GB",
          "availableLanguage": ["en", "hi", "pa", "ta", "te", "ml"],
        },
      ],
      "sameAs": [
        "https://www.facebook.com/chitramtvuk",
        "https://www.instagram.com/chitramtvuk",
        "https://twitter.com/chitramtvuk",
        "https://wa.me/447979637777",
      ],
      "priceRange": "£14.99 - £109.99",
      "currenciesAccepted": "GBP",
      "paymentAccepted": "Credit Card, Debit Card, UK Faster Payments Bank Transfer, PayPal",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1420",
        "bestRating": "5",
        "worstRating": "1",
      },
      "hasOfferCatalog": {
        "@id": "https://chitramtv.eu/#catalog",
      },
    },
    {
      "@type": "OfferCatalog",
      "@id": "https://chitramtv.eu/#catalog",
      "name": "ChitramTV UK Plans & Hardware Catalogue",
      "numberOfItems": 6,
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Watch on Your Android TV & Firestick 12 + 2 Months Service",
            "description":
              "14-month flagship subscription with 500+ Indian channels, 4K cricket, and 14-day DVR for up to 4 devices.",
            "sku": "CTV-SUB-14M",
          },
          "price": "89.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Renewal (12 + 2 Months Free)",
            "description":
              "Instant line extension for existing ChitramTV set-top box or Firestick accounts.",
            "sku": "CTV-REN-14M",
          },
          "price": "89.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV 6 Months Subscription",
            "description":
              "Multi-month family pass with 14-day DVR and 3 simultaneous screens.",
            "sku": "CTV-SUB-6M",
          },
          "price": "59.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "1 Month Service Pass",
            "description":
              "Zero-contract monthly streaming pass for 2 simultaneous devices.",
            "sku": "CTV-SUB-1M",
          },
          "price": "14.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Black Edition C1 Box Only",
            "description":
              "Official 4K HDR Android 14 streaming receiver with Bluetooth remote.",
            "sku": "CTV-HW-C1",
          },
          "price": "59.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Box + 1 Year Service Bundle",
            "description":
              "Turnkey hardware + 12-month pass with 1-year UK hardware warranty.",
            "sku": "CTV-BND-C1-1YR",
          },
          "price": "109.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": "https://chitramtv.eu/buy-now",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="theme-color" content="#dd0e1c" />
        <meta name="msapplication-TileColor" content="#dd0e1c" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(linkedSchemaGraph) }}
        />
      </head>
      <body className="font-sans bg-background text-foreground min-h-screen antialiased selection:bg-primary/20 selection:text-primary">
        <SiteShell>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
