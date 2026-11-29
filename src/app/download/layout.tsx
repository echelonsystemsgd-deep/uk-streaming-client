import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Download TV Apps, APKs & PC Emulators · Instant UK Access",
  description:
    "Download official ChitramTV APKs for Android Smart TV, Amazon Firestick, mobile devices, and PC emulators. Get instant WhatsApp activation links and stream today!",
  alternates: {
    canonical: "https://chitramtv.eu/download",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://chitramtv.eu/download",
    siteName: "ChitramTV UK",
    title: "ChitramTV UK | Download TV Apps, APKs & PC Emulators · Instant UK Access",
    description:
      "Download official ChitramTV APKs for Android Smart TV, Amazon Firestick, mobile devices, and PC emulators. Get instant WhatsApp activation links and stream today!",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "ChitramTV UK Official App and APK Downloads",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChitramTV UK | Download TV Apps, APKs & PC Emulators · Instant UK Access",
    description:
      "Download official ChitramTV APKs for Android Smart TV, Amazon Firestick, mobile devices, and PC emulators. Get instant WhatsApp activation links and stream today!",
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

export default function DownloadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
