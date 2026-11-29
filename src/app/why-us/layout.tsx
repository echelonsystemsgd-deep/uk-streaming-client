import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Engineered for British Indian Families · London & UK Diaspora",
  description:
    "Discover why British Indian households trust ChitramTV UK. Dedicated London edge CDN relays, 14-day DVR for NHS shift workers, and UK support. Join our family!",
  alternates: {
    canonical: "https://chitramtv.eu/why-us",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/why-us",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Engineered for British Indian Families · London & UK Diaspora",
    description:
      "Discover why British Indian households trust ChitramTV UK. Dedicated London edge CDN relays, 14-day DVR for NHS shift workers, and UK support. Join our family!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Why Choose ChitramTV UK — Diaspora Streaming Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Engineered for British Indian Families · London & UK Diaspora",
    description:
      "Discover why British Indian households trust ChitramTV UK. Dedicated London edge CDN relays, 14-day DVR for NHS shift workers, and UK support. Join our family!",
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

export default function WhyUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
