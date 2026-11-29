import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | 7-Day Money-Back Guarantee & Hardware Returns · UK Consumer Rights",
  description:
    "Review our transparent 7-day money-back guarantee, 1-year hardware warranty, and PayPal buyer protection under UK consumer laws. Read full refund policies here!",
  alternates: {
    canonical: "https://chitramtv.eu/refund-policy",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/refund-policy",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | 7-Day Money-Back Guarantee & Hardware Returns · UK Consumer Rights",
    description:
      "Review our transparent 7-day money-back guarantee, 1-year hardware warranty, and PayPal buyer protection under UK consumer laws. Read full refund policies here!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Guarantee and Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | 7-Day Money-Back Guarantee & Hardware Returns · UK Consumer Rights",
    description:
      "Review our transparent 7-day money-back guarantee, 1-year hardware warranty, and PayPal buyer protection under UK consumer laws. Read full refund policies here!",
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

export default function RefundPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
