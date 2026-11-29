import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | 14-Day DVR Catch-Up & 4K Ultra HD Streaming · UK Nationwide",
  description:
    "Experience 14-day catch-up TV, 10,000+ Bollywood movies on demand, and live 4K cricket on 4 screens at once across the UK. Explore all streaming features today!",
  alternates: {
    canonical: "https://chitramtv.eu/features",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/features",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | 14-Day DVR Catch-Up & 4K Ultra HD Streaming · UK Nationwide",
    description:
      "Experience 14-day catch-up TV, 10,000+ Bollywood movies on demand, and live 4K cricket on 4 screens at once across the UK. Explore all streaming features today!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Premium Streaming Features",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | 14-Day DVR Catch-Up & 4K Ultra HD Streaming · UK Nationwide",
    description:
      "Experience 14-day catch-up TV, 10,000+ Bollywood movies on demand, and live 4K cricket on 4 screens at once across the UK. Explore all streaming features today!",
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

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
