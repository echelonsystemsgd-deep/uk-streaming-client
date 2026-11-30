import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "ChitramTV UK | Official IPTV Boxes & Subscription Passes",
  description:
    "Order genuine ChitramTV C1 boxes and 1 to 14-month subscriptions with fast UK delivery. Direct WhatsApp support and instant activation. Choose your package now!",
  alternates: {
    canonical: `${siteUrl}/buy-now`,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${siteUrl}/buy-now`,
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Official IPTV Boxes & Subscription Passes",
    description:
      "Order genuine ChitramTV C1 boxes and 1 to 14-month subscriptions with fast UK delivery. Direct WhatsApp support and instant activation. Choose your package now!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Official Subscription & Hardware Catalogue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Official IPTV Boxes & Subscription Passes",
    description:
      "Order genuine ChitramTV C1 boxes and 1 to 14-month subscriptions with fast UK delivery. Direct WhatsApp support and instant activation. Choose your package now!",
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

export default function BuyNowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

