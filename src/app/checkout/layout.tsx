import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "ChitramTV UK | Secure Checkout · PayPal Protection",
  description:
    "Complete your ChitramTV UK order with PayPal Buyer Protection in British Pounds (£). Instant dispatch for subscriptions and Royal Mail delivery for TV boxes.",
  alternates: {
    canonical: `${siteUrl}/checkout`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

