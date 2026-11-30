import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "ChitramTV UK | IPTV Pricing Plans & Transparent Tariffs",
  description:
    "Compare ChitramTV UK subscription packages from £6.43/month. Zero contract lock-ins, 14-day catch-up, and multi-device streaming across the UK. Get started today!",
  alternates: {
    canonical: `${siteUrl}/plans`,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${siteUrl}/plans`,
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | IPTV Pricing Plans & Transparent Tariffs",
    description:
      "Compare ChitramTV UK subscription packages from £6.43/month. Zero contract lock-ins, 14-day catch-up, and multi-device streaming across the UK. Get started today!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Pricing & Subscription Tariffs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | IPTV Pricing Plans & Transparent Tariffs",
    description:
      "Compare ChitramTV UK subscription packages from £6.43/month. Zero contract lock-ins, 14-day catch-up, and multi-device streaming across the UK. Get started today!",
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

export default function PlansLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

