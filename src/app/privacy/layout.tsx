import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Privacy Policy & UK GDPR Compliance · Shiva Technology Ltd",
  description:
    "Read our comprehensive privacy policy and UK GDPR compliance disclosure. Shiva Technology Ltd protects your data with end-to-end 256-bit SSL encryption.",
  alternates: {
    canonical: "https://chitramtv.eu/privacy",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/privacy",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Privacy Policy & UK GDPR Compliance · Shiva Technology Ltd",
    description:
      "Read our comprehensive privacy policy and UK GDPR compliance disclosure. Shiva Technology Ltd protects your data with end-to-end 256-bit SSL encryption.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Privacy Policy & Data Security",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Privacy Policy & UK GDPR Compliance · Shiva Technology Ltd",
    description:
      "Read our comprehensive privacy policy and UK GDPR compliance disclosure. Shiva Technology Ltd protects your data with end-to-end 256-bit SSL encryption.",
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

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
