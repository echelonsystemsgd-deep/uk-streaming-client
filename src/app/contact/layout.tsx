import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "ChitramTV UK | UK Customer Support & Help Desk (All Days 09:00 - 18:00)",
  description:
    "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our UK technical support team on WhatsApp (+44 7979637777, open all days 09:00 - 18:00) for rapid help. Contact us now!",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: `${siteUrl}/contact`,
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | UK Customer Support & Help Desk (All Days 09:00 - 18:00)",
    description:
      "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our UK technical support team on WhatsApp (+44 7979637777, open all days 09:00 - 18:00) for rapid help. Contact us now!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Customer Support & UK Helpline",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | UK Customer Support & Help Desk (All Days 09:00 - 18:00)",
    description:
      "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our UK technical support team on WhatsApp (+44 7979637777, open all days 09:00 - 18:00) for rapid help. Contact us now!",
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

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

