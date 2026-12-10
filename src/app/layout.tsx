import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { getSiteUrl } from "@/lib/site-url";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2c3640",
};

const siteUrl = getSiteUrl();
const siteTitle = "ChitramTV Streaming UK | Live Indian TV & Catch-Up";
const siteDescription =
  "Stream 500+ live Indian TV channels, live cricket in 4K UHD, and 10,000+ movies across the UK with 14-day catch-up TV. Order your official pass today!";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | ChitramTV Streaming UK",
  },
  description: siteDescription,
  applicationName: "ChitramTV Streaming UK",
  authors: [
    { name: "ChitramTV Streaming UK", url: siteUrl },
    { name: "Mercian Wealth Automation", url: "https://mercianwealth.com" },
  ],
  creator: "ChitramTV Streaming UK",
  publisher: "ChitramTV Streaming UK",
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
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "ChitramTV UK",
    title: siteTitle,
    description: siteDescription,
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
    title: siteTitle,
    description: siteDescription,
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
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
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
        "@id": `${siteUrl}/#organization`,
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteUrl}/channels?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      "inLanguage": "en-GB",
    },
    {
      "@type": ["LocalBusiness", "OnlineBusiness", "Organization"],
      "@id": `${siteUrl}/#organization`,
      "name": "ChitramTV UK",
      "legalName": "Shiva Technology Ltd",
      "alternateName": "Chitram TV UK",
      "url": siteUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/Logo.png`,
        "width": 1843,
        "height": 1209,
      },
      "image": `${siteUrl}/og-image.jpg`,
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
        "streetAddress": "138 Uxbridge Road",
        "addressLocality": "Hayes",
        "addressRegion": "Middlesex",
        "postalCode": "UB4 0JH",
        "addressCountry": "GB",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.5229,
        "longitude": -0.422,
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
          "closes": "18:00",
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
        "@id": `${siteUrl}/#catalog`,
      },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${siteUrl}/#catalog`,
      "name": "ChitramTV Streaming UK Plans & Hardware Catalogue",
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
            "image": `${siteUrl}/products/14months.webp`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "89.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 7,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "89.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Renewal (12 + 2 Months Free)",
            "description":
              "Instant line extension for existing ChitramTV set-top box or Firestick accounts.",
            "sku": "CTV-REN-14M",
            "image": `${siteUrl}/products/renewal.webp`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "89.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 7,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "89.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV 6 Months Subscription",
            "description":
              "Multi-month family pass with 14-day DVR and 3 simultaneous screens.",
            "sku": "CTV-SUB-6M",
            "image": `${siteUrl}/products/6months.webp`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "59.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 7,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "59.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "1 Month Service Pass",
            "description":
              "Zero-contract monthly streaming pass for 2 simultaneous devices.",
            "sku": "CTV-SUB-1M",
            "image": `${siteUrl}/products/1month.webp`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "14.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 7,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "14.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Black Edition C1 Box Only",
            "description":
              "Official 4K HDR Android 14 streaming receiver with Bluetooth remote.",
            "sku": "CTV-HW-C1",
            "image": `${siteUrl}/products/box-only.png`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "59.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 14,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "59.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "ChitramTV Box + 1 Year Service Bundle",
            "description":
              "Turnkey hardware + 12-month pass with 1-year UK hardware warranty.",
            "sku": "CTV-BND-C1-1YR",
            "image": `${siteUrl}/products/box-bundle.png`,
            "brand": { "@type": "Brand", "name": "ChitramTV" },
            "offers": {
              "@type": "Offer",
              "price": "109.99",
              "priceCurrency": "GBP",
              "priceValidUntil": "2027-12-31",
              "availability": "https://schema.org/InStock",
              "url": `${siteUrl}/buy-now`,
              "hasMerchantReturnPolicy": {
                "@type": "MerchantReturnPolicy",
                "applicableCountry": "GB",
                "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
                "merchantReturnDays": 14,
                "returnMethod": "https://schema.org/ReturnByMail",
                "returnFees": "https://schema.org/FreeReturn",
              },
              "shippingDetails": {
                "@type": "OfferShippingDetails",
                "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "GBP" },
                "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "GB" },
              },
            },
          },
          "price": "109.99",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "url": `${siteUrl}/buy-now`,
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
        <meta name="title" content={siteTitle} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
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

