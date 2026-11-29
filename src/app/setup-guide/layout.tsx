import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | 3-Minute Fast Device Setup Guide · Firestick, Smart TV & Box",
  description:
    "Easy step-by-step setup guide for Amazon Firestick, Android TV, Samsung, LG & ChitramTV boxes. Includes UK broadband settings. Start streaming your channels now!",
  alternates: {
    canonical: "https://chitramtv.eu/setup-guide",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/setup-guide",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | 3-Minute Fast Device Setup Guide · Firestick, Smart TV & Box",
    description:
      "Easy step-by-step setup guide for Amazon Firestick, Android TV, Samsung, LG & ChitramTV boxes. Includes UK broadband settings. Start streaming your channels now!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Fast Installation & Setup Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | 3-Minute Fast Device Setup Guide · Firestick, Smart TV & Box",
    description:
      "Easy step-by-step setup guide for Amazon Firestick, Android TV, Samsung, LG & ChitramTV boxes. Includes UK broadband settings. Start streaming your channels now!",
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

export default function SetupGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
