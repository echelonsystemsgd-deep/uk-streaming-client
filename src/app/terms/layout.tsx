import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Terms & Conditions · Shiva Technology Ltd United Kingdom",
  description:
    "Read terms and conditions for ChitramTV UK services, subscriptions, and hardware sales operated by Shiva Technology Ltd under the laws of England and Wales.",
  alternates: {
    canonical: "https://chitramtv.eu/terms",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/terms",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Terms & Conditions · Shiva Technology Ltd United Kingdom",
    description:
      "Read terms and conditions for ChitramTV UK services, subscriptions, and hardware sales operated by Shiva Technology Ltd under the laws of England and Wales.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Terms and Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Terms & Conditions · Shiva Technology Ltd United Kingdom",
    description:
      "Read terms and conditions for ChitramTV UK services, subscriptions, and hardware sales operated by Shiva Technology Ltd under the laws of England and Wales.",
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

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
