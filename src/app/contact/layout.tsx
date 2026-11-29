import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | 24/7 Customer Support & Help Desk · London & UK Helpline",
  description:
    "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our London technical support team 24/7 on WhatsApp for rapid help. Contact us now!",
  alternates: {
    canonical: "https://chitramtv.eu/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/contact",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | 24/7 Customer Support & Help Desk · London & UK Helpline",
    description:
      "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our London technical support team 24/7 on WhatsApp for rapid help. Contact us now!",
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
    title: "ChitramTV UK | 24/7 Customer Support & Help Desk · London & UK Helpline",
    description:
      "Need assistance with ChitramTV UK? Call our helpline at 07979637777 or message our London technical support team 24/7 on WhatsApp for rapid help. Contact us now!",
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
