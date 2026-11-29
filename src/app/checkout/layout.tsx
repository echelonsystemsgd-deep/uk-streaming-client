import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ChitramTV UK | Secure Checkout · PayPal Buyer Protection UK",
  description:
    "Complete your ChitramTV UK order with PayPal Buyer Protection in British Pounds (£). Instant dispatch for subscriptions and Royal Mail delivery for TV boxes.",
  alternates: {
    canonical: "https://chitramtv.eu/checkout",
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
