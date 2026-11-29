import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Frequently Asked Questions & UK Support Desk · Help Center",
  description:
    "Get instant answers regarding ChitramTV UK device setup, renewals, BT/Virgin broadband router tips, and payments. Contact our 24/7 UK WhatsApp help desk today!",
  alternates: {
    canonical: "https://chitramtv.eu/faq",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/faq",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Frequently Asked Questions & UK Support Desk · Help Center",
    description:
      "Get instant answers regarding ChitramTV UK device setup, renewals, BT/Virgin broadband router tips, and payments. Contact our 24/7 UK WhatsApp help desk today!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Help Desk & FAQ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Frequently Asked Questions & UK Support Desk · Help Center",
    description:
      "Get instant answers regarding ChitramTV UK device setup, renewals, BT/Virgin broadband router tips, and payments. Contact our 24/7 UK WhatsApp help desk today!",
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

export default function FaqLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
