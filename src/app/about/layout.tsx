import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Official Indian Streaming Provider · Shiva Technology Ltd UK",
  description:
    "Learn about ChitramTV UK, operated by Shiva Technology Ltd. We provide 500+ live Indian TV channels, 14-day DVR, and 4K streaming to 150k+ homes. Read our story!",
  alternates: {
    canonical: "https://chitramtv.eu/about",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/about",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Official Indian Streaming Provider · Shiva Technology Ltd UK",
    description:
      "Learn about ChitramTV UK, operated by Shiva Technology Ltd. We provide 500+ live Indian TV channels, 14-day DVR, and 4K streaming to 150k+ homes. Read our story!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "About ChitramTV UK and Shiva Technology Ltd",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Official Indian Streaming Provider · Shiva Technology Ltd UK",
    description:
      "Learn about ChitramTV UK, operated by Shiva Technology Ltd. We provide 500+ live Indian TV channels, 14-day DVR, and 4K streaming to 150k+ homes. Read our story!",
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

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
