import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "ChitramTV UK | 500+ Live Indian TV Channels & EPG Guide",
  description:
    "Explore 500+ live Hindi, Punjabi, Tamil, Telugu, and Malayalam channels with 14-day catch-up and 4K sports across the UK. Browse the complete channel guide now!",
  alternates: {
    canonical: `${siteUrl}/channels`,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${siteUrl}/channels`,
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | 500+ Live Indian TV Channels & EPG Guide",
    description:
      "Explore 500+ live Hindi, Punjabi, Tamil, Telugu, and Malayalam channels with 14-day catch-up and 4K sports across the UK. Browse the complete channel guide now!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK 500+ Live Channels Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | 500+ Live Indian TV Channels & EPG Guide",
    description:
      "Explore 500+ live Hindi, Punjabi, Tamil, Telugu, and Malayalam channels with 14-day catch-up and 4K sports across the UK. Browse the complete channel guide now!",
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

export default function ChannelsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

